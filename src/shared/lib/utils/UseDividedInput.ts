export interface FrameData {
    value: Ref<string>
    element: Ref<HTMLInputElement | undefined>
}

export const useDividedInput = <T extends FrameData>(
    frames: T[],
    onChange: () => void,
    onFinish: (value: string) => void
) => {
    const onFocus = (index: number) => {
        if (frames[index]?.value.value) return

        const i = frames.findIndex(frame => frame.value.value === "")
        if (i < 0) return

        safeFocus(i)
    }

    const onPaste = (index: number, event: ClipboardEvent) => {
        event.preventDefault()
        const value = event.clipboardData?.getData("text") || ""
        const cleanValue = value.replace(/\s/g, "").slice(0, frames.length)
        if (!/^\d+$/.test(cleanValue)) return

        let i = index
        for (; i < frames.length; i++) {
            if (i >= cleanValue.length + index) break
            frames[i]!.value.value = cleanValue.slice(i - index, i - index + 1)
        }
        if (i < frames.length) {
            frames[i]!.element.value?.focus()

        } else {
            frames[frames.length - 1]!.element.value?.focus()
        }
    }

    const onFrameKeydown = (index: number, event: KeyboardEvent) => {
        const { key } = event
        const isSystem = event.ctrlKey || event.metaKey

        if (isSystem) {
            const allowedKeys = ['a', 'c', 'v', 'x']
            if (allowedKeys.includes(key.toLowerCase())) return
        }

        event.preventDefault()

        if (/^\d$/.test(key.slice(0, 1))) {
            onChange()
            handleNumberKey(index, key)

        } else if (key === "Backspace") {
            onChange()
            handleBackspaceKey(index)

        } else if (["ArrowLeft", "ArrowRight"].includes(key)) {
            handleArrowKey(index, key)
        }
    }

    const handleNumberKey = (index: number, key: string) => {
        if (!frames[index]!.value.value) {
            frames[index]!.value.value = key.slice(0, 1)

        } else if (index + 1 < frames.length && !frames[index + 1]!.value.value) {
            index += 1
            frames[index]!.value.value = key.slice(0, 1)
        }

        if (index + 1 < frames.length) {
            safeFocus(index + 1)

        } else {
            safeFocus(frames.length - 1)
            onFinish(frames.map(frame => frame.value.value).join(""))
        }
    }

    const handleBackspaceKey = (index: number) => {
        for (let i = index; i < frames.length; i++) {
            frames[i]!.value.value = frames[i + 1]?.value.value || ""
        }

        safeFocus(index - 1)
    }

    const handleArrowKey = (index: number, key: string) => {
        if (key === "ArrowLeft") {
            safeFocus(index - 1)

        } else {
            safeFocus(index + 1)
        }
    }

    const safeFocus = (index: number) => {
        const safeIndex = Math.min(frames.length - 1, Math.max(index, 0))
        frames[safeIndex]!.element.value?.focus()
    }

    return { onFrameKeydown, onFocus, onPaste }
}