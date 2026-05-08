import { useState, useCallback, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { streamTurn } from '../lib/claude'
import type { MessageParam, AssistantBlock } from '../lib/claude'
import { useCartStore } from '../lib/store'
import { PRODUCTS } from '../lib/products'

export interface ActionChip {
  label: string
  success: boolean
}

export interface DisplayMessage {
  id: string
  role: 'user' | 'assistant'
  text: string
  isStreaming?: boolean
  actions?: ActionChip[]
}

const WELCOME: DisplayMessage = {
  id: 'welcome',
  role: 'assistant',
  text: "Hi! I'm your Solar Advisor ⚡ Tell me your monthly electricity bill or what you're looking for, and I'll recommend the right solar solution for you.",
}

export function useChat() {
  const navigate = useNavigate()
  const cartStore = useCartStore()
  const [displayMessages, setDisplayMessages] = useState<DisplayMessage[]>([WELCOME])
  const [isStreaming, setIsStreaming] = useState(false)
  const apiMessagesRef = useRef<MessageParam[]>([])

  const updateMessage = useCallback(
    (id: string, text: string, actions?: ActionChip[], done = false) => {
      setDisplayMessages((prev) =>
        prev.map((m) =>
          m.id === id ? { ...m, text, actions, isStreaming: !done } : m,
        ),
      )
    },
    [],
  )

  const executeTool = useCallback(
    (name: string, input: Record<string, unknown>): { message: string; label: string; success: boolean } => {
      if (name === 'add_to_cart') {
        const productId = input.product_id as string
        const quantity = Math.max(1, (input.quantity as number) || 1)
        const product = PRODUCTS.find((p) => p.id === productId)
        if (!product) {
          return { message: `Product "${productId}" not found in catalog.`, label: 'Product not found', success: false }
        }
        for (let i = 0; i < quantity; i++) cartStore.addItem(product)
        cartStore.setCartOpen(true)
        return {
          message: `Added ${quantity}× "${product.name}" to cart. Price: ₱${product.price.toLocaleString()} each.`,
          label: `Added ${product.name} to cart`,
          success: true,
        }
      }

      if (name === 'navigate_to_product') {
        const productId = input.product_id as string
        const product = PRODUCTS.find((p) => p.id === productId)
        if (!product) {
          return { message: `Product "${productId}" not found.`, label: 'Product not found', success: false }
        }
        navigate(`/products/${productId}`)
        return {
          message: `Navigated to the product page for "${product.name}".`,
          label: `Viewing ${product.name}`,
          success: true,
        }
      }

      if (name === 'navigate_to_products') {
        navigate('/products')
        const category = input.category as string | undefined
        return {
          message: `Navigated to the ${category ? category + ' ' : ''}products catalog.`,
          label: `Browsing ${category ?? 'all'} products`,
          success: true,
        }
      }

      return { message: `Unknown tool: ${name}`, label: 'Unknown action', success: false }
    },
    [cartStore, navigate],
  )

  const sendMessage = useCallback(
    async (text: string) => {
      if (isStreaming) return

      const userMsgId = `user-${Date.now()}`
      setDisplayMessages((prev) => [...prev, { id: userMsgId, role: 'user', text }])
      apiMessagesRef.current = [...apiMessagesRef.current, { role: 'user', content: text }]

      setIsStreaming(true)

      const assistantMsgId = `assistant-${Date.now()}`
      setDisplayMessages((prev) => [
        ...prev,
        { id: assistantMsgId, role: 'assistant', text: '', isStreaming: true },
      ])

      let currentText = ''
      let allActions: ActionChip[] = []
      let continueLoop = true

      while (continueLoop) {
        continueLoop = false
        const pendingToolResults: Array<{
          type: 'tool_result'
          tool_use_id: string
          content: string
        }> = []

        try {
          for await (const chunk of streamTurn(apiMessagesRef.current)) {
            if (chunk.type === 'text_delta') {
              currentText += chunk.text
              updateMessage(assistantMsgId, currentText, allActions.length > 0 ? allActions : undefined)
            } else if (chunk.type === 'tool_use') {
              const result = executeTool(chunk.name, chunk.input)
              allActions = [...allActions, { label: result.label, success: result.success }]
              pendingToolResults.push({
                type: 'tool_result',
                tool_use_id: chunk.id,
                content: result.message,
              })
              updateMessage(assistantMsgId, currentText, allActions)
            } else if (chunk.type === 'done') {
              const assistantContent: AssistantBlock[] = chunk.content.filter(
                (b) => b.type !== 'text' || b.text.length > 0,
              )
              apiMessagesRef.current = [
                ...apiMessagesRef.current,
                { role: 'assistant', content: assistantContent as MessageParam['content'] },
              ]

              if (chunk.stop_reason === 'tool_use' && pendingToolResults.length > 0) {
                apiMessagesRef.current = [
                  ...apiMessagesRef.current,
                  { role: 'user', content: pendingToolResults },
                ]
                continueLoop = true
              } else {
                updateMessage(
                  assistantMsgId,
                  currentText,
                  allActions.length > 0 ? allActions : undefined,
                  true,
                )
              }
            }
          }
        } catch (err) {
          console.error('Chat error:', err)
          const errorText =
            currentText ||
            "Sorry, I couldn't connect to the AI. Please make sure your API key is set in the .env file."
          updateMessage(assistantMsgId, errorText, undefined, true)
          continueLoop = false
        }
      }

      setIsStreaming(false)
    },
    [isStreaming, executeTool, updateMessage],
  )

  return { messages: displayMessages, isStreaming, sendMessage }
}
