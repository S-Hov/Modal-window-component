# Vanilla JS Modal

A small, dependency-free modal window component written in plain JavaScript and CSS.
It opens modals by data attributes, closes them by close buttons, overlay click, or Escape, locks page scroll, restores focus, and keeps keyboard focus inside the active modal.

## Features

- No dependencies and no framework required.
- Declarative triggers with `data-modal-target`.
- Multiple modals on one page.
- Close by `data-modal-close`, overlay click, and `Escape`.
- Focus restore after closing.
- Basic focus trap for keyboard navigation.
- CSS transitions with a safe fallback timer.
- Public JavaScript API for manual control.

## Files

- `modal.modal.js` - main `Modal` class.
- `modal.js` - small entry file that exports `initModal` and `Modal`.
- `modal.css` - default modal styles.
- `modal.html` - working demo page.

## Quick Start

Add the CSS file:

```html
<link rel="stylesheet" href="./modal.css">
```

Add a trigger:

```html
<button type="button" data-modal-target="login-modal">
    Open modal
</button>
```

Add a modal with the same name in `data-modal`:

```html
<div class="modal" data-modal="login-modal" hidden aria-hidden="true">
    <div class="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="login-modal-title">
        <button type="button" class="modal__close" data-modal-close aria-label="Close modal">&times;</button>

        <div class="modal__header">
            <h2 id="login-modal-title">Login</h2>
        </div>

        <div class="modal__body">
            Modal content
        </div>

        <div class="modal__footer">
            <button type="button" data-modal-close>Cancel</button>
            <button type="button">Submit</button>
        </div>
    </div>
</div>
```

Initialize the script:

```html
<script type="module">
    import { initModal } from './modal.js'

    initModal()
</script>
```

You can also open `modal.html` in a browser to see the demo.

## JavaScript API

```js
import { Modal, initModal } from './modal.js'

initModal()

Modal.open('login-modal')
Modal.close('login-modal')
Modal.closeAll()

const modal = new Modal()
modal.isOpen('login-modal')
```

The `open` and `close` methods accept either a modal name or a modal element:

```js
const modalElement = document.querySelector('[data-modal="login-modal"]')

Modal.open(modalElement)
Modal.close(modalElement)
```

## Events

Each modal dispatches custom events:

```js
const loginModal = document.querySelector('[data-modal="login-modal"]')

loginModal.addEventListener('modal:open', (event) => {
    console.log('Opened:', event.detail.modal)
})

loginModal.addEventListener('modal:close', (event) => {
    console.log('Closed:', event.detail.modal)
})
```

## Markup Rules

- A trigger must have `data-modal-target="modal-name"`.
- A modal must have matching `data-modal="modal-name"`.
- A close button or any close element must have `data-modal-close`.
- The dialog container should use `.modal__dialog`.
- Use `hidden` and `aria-hidden="true"` for modals that are closed by default.

## Styling

The default CSS uses these classes:

- `.modal` - overlay.
- `.modal__dialog` - dialog panel.
- `.modal__close` - close button.
- `.modal__header`, `.modal__body`, `.modal__footer` - optional layout sections.
- `.is-open` and `.is-closing` - state classes added by JavaScript.
- `body.is-modal-open` - body scroll lock.

You can override the default colors with CSS variables:

```css
:root {
    --main-bg-1: #ffffff;
    --text-color-2: #111827;
    --border: 1px solid #e5e7eb;
}
```

## Browser Support

The component uses modern browser APIs such as ES modules, `class`, `closest`, `CustomEvent`, and `requestAnimationFrame`. It is intended for current evergreen browsers.

---

# Vanilla JS Modal RU

Небольшой компонент модальных окон без зависимостей, написанный на чистом JavaScript и CSS.
Он открывает окна через data-атрибуты, закрывает их по кнопке, клику по оверлею или Escape, блокирует прокрутку страницы, возвращает фокус и удерживает клавиатурный фокус внутри активного окна.

## Возможности

- Без зависимостей и без привязки к фреймворку.
- Декларативное открытие через `data-modal-target`.
- Несколько модальных окон на одной странице.
- Закрытие через `data-modal-close`, клик по оверлею и `Escape`.
- Возврат фокуса после закрытия.
- Базовая ловушка фокуса для навигации с клавиатуры.
- CSS-анимации с безопасным fallback-таймером.
- Публичный JavaScript API для ручного управления.

## Файлы

- `modal.modal.js` - основной класс `Modal`.
- `modal.js` - entry-файл, экспортирует `initModal` и `Modal`.
- `modal.css` - базовые стили модального окна.
- `modal.html` - рабочая демо-страница.

## Быстрый старт

Подключите CSS:

```html
<link rel="stylesheet" href="./modal.css">
```

Добавьте кнопку открытия:

```html
<button type="button" data-modal-target="login-modal">
    Open modal
</button>
```

Добавьте модальное окно с таким же именем в `data-modal`:

```html
<div class="modal" data-modal="login-modal" hidden aria-hidden="true">
    <div class="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="login-modal-title">
        <button type="button" class="modal__close" data-modal-close aria-label="Close modal">&times;</button>

        <div class="modal__header">
            <h2 id="login-modal-title">Login</h2>
        </div>

        <div class="modal__body">
            Modal content
        </div>

        <div class="modal__footer">
            <button type="button" data-modal-close>Cancel</button>
            <button type="button">Submit</button>
        </div>
    </div>
</div>
```

Инициализируйте модуль:

```html
<script type="module">
    import { initModal } from './modal.js'

    initModal()
</script>
```

Также можно открыть `modal.html` в браузере и посмотреть демо.

## JavaScript API

```js
import { Modal, initModal } from './modal.js'

initModal()

Modal.open('login-modal')
Modal.close('login-modal')
Modal.closeAll()

const modal = new Modal()
modal.isOpen('login-modal')
```

Методы `open` и `close` принимают имя модального окна или DOM-элемент:

```js
const modalElement = document.querySelector('[data-modal="login-modal"]')

Modal.open(modalElement)
Modal.close(modalElement)
```

## События

Каждое модальное окно отправляет custom events:

```js
const loginModal = document.querySelector('[data-modal="login-modal"]')

loginModal.addEventListener('modal:open', (event) => {
    console.log('Opened:', event.detail.modal)
})

loginModal.addEventListener('modal:close', (event) => {
    console.log('Closed:', event.detail.modal)
})
```

## Правила разметки

- Кнопка открытия должна иметь `data-modal-target="modal-name"`.
- Модальное окно должно иметь соответствующий `data-modal="modal-name"`.
- Кнопка или элемент закрытия должен иметь `data-modal-close`.
- Контейнер диалога должен использовать класс `.modal__dialog`.
- Для закрытых по умолчанию окон используйте `hidden` и `aria-hidden="true"`.

## Стилизация

Базовый CSS использует такие классы:

- `.modal` - оверлей.
- `.modal__dialog` - панель диалога.
- `.modal__close` - кнопка закрытия.
- `.modal__header`, `.modal__body`, `.modal__footer` - опциональные секции.
- `.is-open` и `.is-closing` - классы состояния, которые добавляет JavaScript.
- `body.is-modal-open` - блокировка прокрутки страницы.

Цвета можно переопределить через CSS-переменные:

```css
:root {
    --main-bg-1: #ffffff;
    --text-color-2: #111827;
    --border: 1px solid #e5e7eb;
}
```

## Поддержка браузеров

Компонент использует современные браузерные API: ES modules, `class`, `closest`, `CustomEvent` и `requestAnimationFrame`. Он рассчитан на актуальные evergreen-браузеры.
