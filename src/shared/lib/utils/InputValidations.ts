export interface InputValidationResult {
    status: boolean
    message?: string
}

export const validateEmail = (email: string): InputValidationResult => {
    const emailReg = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

    const status = emailReg.test(email)
    const message = status ? undefined : "Некорректная почта"

    return { status, message }
}

export const validatePassword = (password: string): InputValidationResult => {
    if (password.length < 8) {
        return { status: false, message: "Пароль должен содержать минимум 8 символов" }
    }

    if (/[()\[\]{}<>'"\\\/\s]/.test(password)) {
        return { status: false, message: "Пароль содержит недопустимые символы" }
    }

    if (!/[A-Za-z]/.test(password)) {
        return { status: false, message: "Добавьте хотя бы одну букву" }
    }

    if (!/\d/.test(password)) {
        return { status: false, message: "Добавьте хотя бы одну цифру" }
    }

    return { status: true, message: undefined }
}