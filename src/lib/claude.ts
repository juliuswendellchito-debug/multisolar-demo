import Anthropic from '@anthropic-ai/sdk'
import type { MessageParam, Tool } from '@anthropic-ai/sdk/resources'
import { PRODUCTS } from './products'

const client = new Anthropic({
  apiKey: (import.meta.env.VITE_CLAUDE_API_KEY as string) || '',
  dangerouslyAllowBrowser: true,
})

const SYSTEM_PROMPT = `You are Solar Advisor, a friendly expert sales assistant for Multi-Solar Philippines — a premium solar energy retailer serving Filipino homeowners and businesses.

You help customers:
- Find the right solar products for their needs and budget
- Understand solar technology and its benefits
- Calculate ROI and payback periods
- Add products to their cart and navigate to product pages

Philippine energy context:
- Typical electricity rate: ₱10–13 per kWh (Meralco residential)
- Solar sizing: monthly bill ÷ ₱11/kWh = monthly kWh used; annual kWh ÷ 4.5 peak-sun-hours ÷ 365 = system kW needed
- Net metering is available through Meralco and other distribution utilities
- Typhoon season: June–November; all panels in the catalog are rated for 200 km/h wind
- Rainy season reduces output by ~20% but panels still produce useful power

## Product Catalog
${JSON.stringify(
  PRODUCTS.map((p) => ({
    id: p.id,
    name: p.name,
    category: p.category,
    price: p.price,
    originalPrice: p.originalPrice,
    rating: p.rating,
    shortDesc: p.shortDesc,
    inStock: p.inStock,
    warranty: p.warranty,
    badge: p.badge,
    specs: p.specs,
  })),
  null,
  2,
)}

## Guidelines
- Always use ₱ for prices (e.g. ₱15,800)
- Keep responses concise — 2–4 sentences per point, then offer an action
- Be warm and helpful, not pushy
- After recommending a product, always offer to add it to the cart or show the product page
- Use the add_to_cart or navigate_to_product tools when the customer agrees`

const TOOLS: Tool[] = [
  {
    name: 'add_to_cart',
    description: "Add a product to the customer's shopping cart.",
    input_schema: {
      type: 'object' as const,
      properties: {
        product_id: {
          type: 'string',
          description: 'The product ID from the catalog (e.g. "ecomax-400w")',
        },
        quantity: {
          type: 'number',
          description: 'Number of units to add. Defaults to 1.',
        },
      },
      required: ['product_id'],
    },
  },
  {
    name: 'navigate_to_product',
    description: 'Navigate the customer to a specific product detail page.',
    input_schema: {
      type: 'object' as const,
      properties: {
        product_id: {
          type: 'string',
          description: 'The product ID to navigate to',
        },
      },
      required: ['product_id'],
    },
  },
  {
    name: 'navigate_to_products',
    description: 'Navigate to the product catalog page.',
    input_schema: {
      type: 'object' as const,
      properties: {
        category: {
          type: 'string',
          description:
            'Optional category to mention: panels, inverters, batteries, kits, accessories',
        },
      },
    },
  },
]

export type AssistantBlock =
  | { type: 'text'; text: string }
  | { type: 'tool_use'; id: string; name: string; input: Record<string, unknown> }

export type StreamChunk =
  | { type: 'text_delta'; text: string }
  | { type: 'tool_use'; id: string; name: string; input: Record<string, unknown> }
  | { type: 'done'; content: AssistantBlock[]; stop_reason: string }

export type { MessageParam }

export async function* streamTurn(messages: MessageParam[]): AsyncGenerator<StreamChunk> {
  const blocks = new Map<number, AssistantBlock>()
  const inputBuffers = new Map<number, string>()
  let stopReason = 'end_turn'

  const stream = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 1024,
    system: SYSTEM_PROMPT,
    tools: TOOLS,
    messages,
    stream: true,
  })

  for await (const event of stream) {
    if (event.type === 'content_block_start') {
      if (event.content_block.type === 'text') {
        blocks.set(event.index, { type: 'text', text: '' })
      } else if (event.content_block.type === 'tool_use') {
        blocks.set(event.index, {
          type: 'tool_use',
          id: event.content_block.id,
          name: event.content_block.name,
          input: {},
        })
        inputBuffers.set(event.index, '')
      }
    } else if (event.type === 'content_block_delta') {
      if (event.delta.type === 'text_delta') {
        const block = blocks.get(event.index)
        if (block?.type === 'text') {
          block.text += event.delta.text
          yield { type: 'text_delta', text: event.delta.text }
        }
      } else if (event.delta.type === 'input_json_delta') {
        inputBuffers.set(
          event.index,
          (inputBuffers.get(event.index) ?? '') + event.delta.partial_json,
        )
      }
    } else if (event.type === 'content_block_stop') {
      const block = blocks.get(event.index)
      if (block?.type === 'tool_use') {
        try {
          block.input = JSON.parse(inputBuffers.get(event.index) ?? '{}')
        } catch {
          block.input = {}
        }
        yield { type: 'tool_use', id: block.id, name: block.name, input: block.input }
      }
    } else if (event.type === 'message_delta') {
      stopReason = event.delta.stop_reason ?? 'end_turn'
    }
  }

  yield {
    type: 'done',
    content: Array.from(blocks.values()),
    stop_reason: stopReason,
  }
}
