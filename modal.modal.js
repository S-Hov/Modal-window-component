export class Modal {
    static instance = null

    static selectors = {
        modal: '[data-modal]',
        trigger: '[data-modal-target]',
        close: '[data-modal-close]',
        dialog: '.modal__dialog',
        openClass: 'is-open',
        closingClass: 'is-closing',
        bodyLockClass: 'is-modal-open'
    }

    constructor() {
        if (Modal.instance) {
            return Modal.instance
        }

        this.activeModal = null
        this.lastFocusedElement = null
        this.closeTimers = new WeakMap()

        this.bindEvents()

        Modal.instance = this
    }

    bindEvents() {
        document.addEventListener('click', (event) => {
            const trigger = event.target.closest(Modal.selectors.trigger)
            if (trigger) {
                event.preventDefault()

                const modalName = trigger.dataset.modalTarget
                if (!modalName) return

                this.open(modalName, {
                    trigger
                })

                return
            }

            const closeButton = event.target.closest(Modal.selectors.close)
            if (closeButton) {
                const modal = closeButton.closest(Modal.selectors.modal)
                if (!modal) return

                this.close(modal)
                return
            }

            const modal = event.target.closest(Modal.selectors.modal)
            if (!modal) return

            const dialog = event.target.closest(Modal.selectors.dialog)

            if (!dialog && modal === this.activeModal) {
                this.close(modal)
            }
        })

        document.addEventListener('keydown', (event) => {
            if (!this.activeModal) return

            if (event.key === 'Escape') {
                this.close(this.activeModal)
            }

            if (event.key === 'Tab') {
                this.trapFocus(event)
            }
        })
    }

    getModal(target) {
        if (!target) return null

        if (target instanceof HTMLElement) {
            return target.matches(Modal.selectors.modal) ? target : null
        }

        const escapedTarget = typeof CSS !== 'undefined' && CSS.escape
            ? CSS.escape(target)
            : String(target).replace(/["\\]/g, '\\$&')

        return document.querySelector(`[data-modal="${escapedTarget}"]`)
    }

    open(target, options = {}) {
        const modal = this.getModal(target)
        if (!modal) return

        if (this.activeModal && this.activeModal !== modal) {
            this.close(this.activeModal, { restoreFocus: false })
        }

        window.clearTimeout(this.closeTimers.get(modal))
        modal.classList.remove(Modal.selectors.closingClass)

        this.lastFocusedElement = options.trigger || document.activeElement
        this.activeModal = modal

        modal.hidden = false
        modal.setAttribute('aria-hidden', 'false')

        requestAnimationFrame(() => {
            modal.classList.add(Modal.selectors.openClass)
        })

        document.body.classList.add(Modal.selectors.bodyLockClass)

        this.focusFirstElement(modal)

        modal.dispatchEvent(new CustomEvent('modal:open', {
            detail: {
                modal
            }
        }))
    }

    close(target, options = {}) {
        const {
            restoreFocus = true
        } = options

        const modal = this.getModal(target)
        if (!modal) return
        if (modal.hidden || modal.classList.contains(Modal.selectors.closingClass)) return

        modal.classList.remove(Modal.selectors.openClass)
        modal.classList.add(Modal.selectors.closingClass)
        modal.setAttribute('aria-hidden', 'true')

        let isClosed = false

        const finishClose = () => {
            if (isClosed) return
            isClosed = true
            window.clearTimeout(this.closeTimers.get(modal))
            modal.removeEventListener('transitionend', handleTransitionEnd)

            modal.hidden = true
            modal.classList.remove(Modal.selectors.closingClass)

            if (this.activeModal === modal) {
                this.activeModal = null
                document.body.classList.remove(Modal.selectors.bodyLockClass)
            }

            if (restoreFocus && this.lastFocusedElement) {
                this.lastFocusedElement.focus?.()
            }

            modal.dispatchEvent(new CustomEvent('modal:close', {
                detail: {
                    modal
                }
            }))
        }

        const handleTransitionEnd = (event) => {
            if (event.target === modal) {
                finishClose()
            }
        }

        modal.addEventListener('transitionend', handleTransitionEnd)

        const transitionMs = this.getTransitionDuration(modal)
        if (transitionMs === 0) {
            finishClose()
        } else {
            this.closeTimers.set(modal, window.setTimeout(finishClose, transitionMs + 50))
        }
    }

    closeAll() {
        const modals = document.querySelectorAll(Modal.selectors.modal)

        modals.forEach((modal) => {
            if (!modal.hidden) {
                this.close(modal, { restoreFocus: false })
            }
        })
    }

    isOpen(target) {
        const modal = this.getModal(target)
        if (!modal) return false

        return !modal.hidden
    }

    focusFirstElement(modal) {
        const focusableElement = this.getFocusableElements(modal)[0]
        if (focusableElement) {
            focusableElement.focus()
        } else {
            const dialog = modal.querySelector(Modal.selectors.dialog)
            dialog?.setAttribute('tabindex', '-1')
            dialog?.focus()
        }
    }

    trapFocus(event) {
        const focusableElements = this.getFocusableElements(this.activeModal)
        if (!focusableElements.length) {
            event.preventDefault()
            return
        }

        const firstElement = focusableElements[0]
        const lastElement = focusableElements[focusableElements.length - 1]

        if (event.shiftKey && document.activeElement === firstElement) {
            event.preventDefault()
            lastElement.focus()
        }

        if (!event.shiftKey && document.activeElement === lastElement) {
            event.preventDefault()
            firstElement.focus()
        }
    }

    getFocusableElements(modal) {
        if (!modal) return []

        const focusableSelectors = [
            'button:not([disabled])',
            '[href]',
            'input:not([disabled])',
            'select:not([disabled])',
            'textarea:not([disabled])',
            '[tabindex]:not([tabindex="-1"])'
        ].join(',')

        return [...modal.querySelectorAll(focusableSelectors)]
            .filter((element) => element.offsetParent !== null)
    }

    getTransitionDuration(element) {
        const { transitionDuration, transitionDelay } = getComputedStyle(element)
        const durations = transitionDuration.split(',').map((value) => this.toMilliseconds(value))
        const delays = transitionDelay.split(',').map((value) => this.toMilliseconds(value))

        return Math.max(...durations.map((duration, index) => duration + (delays[index] || 0)))
    }

    toMilliseconds(value) {
        const time = Number.parseFloat(value)
        if (!time) return 0

        return value.trim().endsWith('ms') ? time : time * 1000
    }

    static open(target, options = {}) {
        const instance = new Modal()
        instance.open(target, options)
    }

    static close(target, options = {}) {
        const instance = new Modal()
        instance.close(target, options)
    }

    static closeAll() {
        const instance = new Modal()
        instance.closeAll()
    }
}
