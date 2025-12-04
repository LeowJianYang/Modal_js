# MODAL FORM

A reusable, customizable modal component library for React applications with built-in button components and multi-page support.

## Features

- **Pre-styled Button Component** - Multiple button types (primary, secondary, danger, dashed)
- **Flexible Modal Component** - Customizable modal with smooth animations
- **Multi-page Support** - Create wizards and multi-step forms easily
- **Editable Title** - Allow users to edit modal title inline with double-click or edit icon
- **TypeScript Support** - Fully typed for better developer experience
- **Smooth Animations** - Fade-in/fade-out and pop-in/pop-out effects
- **Custom Footer** - Full control over modal footer buttons

## Installation

```bash
npm install @leowjy/modal_js
```

## Peer Dependencies

This package requires the following peer dependencies:

- React >= 18
- React-DOM >= 18

## Components

### SelfButton

A customizable button component with multiple styles.

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `type` | `"primary" \| "secondary" \| "danger" \| "dashed"` | `"primary"` | Button style type |
| `onClick` | `() => void` | - | Click handler function |
| `children` | `React.ReactNode` | - | Button content |
| `disabled` | `boolean` | `false` | Whether the button is disabled |

#### Example

```tsx
import { SelfButton } from '@leowjy/modal_js';
import '@leowjy/modal_js/dist/index.css';

function App() {
  return (
    <div>
      <SelfButton type="primary" onClick={() => alert('Clicked!')}>
        Click Me
      </SelfButton>
      
      <SelfButton type="danger" onClick={() => console.log('Delete')}>
        Delete
      </SelfButton>
    </div>
  );
}
```

### ModalForm

A flexible modal component with support for single and multi-page content.

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | - | Modal title (required) |
| `open` | `boolean` | - | Controls modal visibility |
| `onOk` | `() => void` | - | Handler for OK button click |
| `onCancel` | `() => void` | - | Handler for Cancel button click |
| `onClose` | `() => void` | - | Handler for modal close |
| `footer` | `ReactNode \| ReactNode[]` | - | Custom footer content |
| `children` | `React.ReactNode` | - | Modal content (required) |
| `multi` | `boolean` | `false` | Enable multi-page mode with navigation |
| `titleEdit` | `boolean` | `false` | Enable inline title editing |
| `onTitleUpdate` | `(newTitle: string) => void` | - | Callback when title is updated |
| `width` | `number \| string` | - | Modal width |

#### Basic Example

```tsx
import { useState } from 'react';
import { ModalForm, SelfButton } from '@leowjy/modal_js';
import '@leowjy/modal_js/dist/index.css';

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <SelfButton onClick={() => setIsOpen(true)}>
        Open Modal
      </SelfButton>

      <ModalForm
        title="My Modal"
        open={isOpen}
        onOk={() => {
          console.log('OK clicked');
          setIsOpen(false);
        }}
        onCancel={() => setIsOpen(false)}
      >
        <p>This is the modal content!</p>
      </ModalForm>
    </div>
  );
}
```

#### Multi-Page Modal Example

Use the `ModalForm.Page` component to create multi-step modals:

```tsx
import { useState } from 'react';
import { ModalForm, SelfButton } from '@leowjy/modal_js';
import '@leowjy/modal_js/dist/index.css'; 

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <SelfButton onClick={() => setIsOpen(true)}>
        Open Wizard
      </SelfButton>

      <ModalForm
        title="Multi-Step Form"
        open={isOpen}
        multi={true}
        onCancel={() => setIsOpen(false)}
        footer={
          <SelfButton onClick={() => setIsOpen(false)}>
            Close
          </SelfButton>
        }
      >
        <ModalForm.Page>
          <h3>Step 1</h3>
          <p>First page content</p>
        </ModalForm.Page>
        
        <ModalForm.Page>
          <h3>Step 2</h3>
          <p>Second page content</p>
        </ModalForm.Page>
        
        <ModalForm.Page>
          <h3>Step 3</h3>
          <p>Final page content</p>
        </ModalForm.Page>
      </ModalForm>
    </div>
  );
}
```

#### Custom Footer Example

```tsx
<ModalForm
  title="Custom Footer Modal"
  open={isOpen}
  footer={
    <>
      <SelfButton type="danger" onClick={() => console.log('Delete')}>
        Delete
      </SelfButton>
      <SelfButton type="secondary" onClick={() => setIsOpen(false)}>
        Close
      </SelfButton>
      <SelfButton type="primary" onClick={() => console.log('Save')}>
        Save
      </SelfButton>
    </>
  }
>
  <p>Modal content with custom footer buttons</p>
</ModalForm>
```

#### Editable Title Example

Enable users to edit the modal title inline by double-clicking or using the edit icon:

```tsx
import { useState } from 'react';
import { ModalForm, SelfButton } from '@leowjy/modal_js';
import '@leowjy/modal_js/dist/index.css';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('Editable Modal Title');

  return (
    <div>
      <SelfButton onClick={() => setIsOpen(true)}>
        Open Modal
      </SelfButton>

      <ModalForm
        title={modalTitle}
        open={isOpen}
        titleEdit={true}
        onTitleUpdate={(newTitle) => {
          console.log('Title updated to:', newTitle);
          setModalTitle(newTitle);
        }}
        onCancel={() => setIsOpen(false)}
      >
        <p>Double-click the title or click the edit icon to change it!</p>
      </ModalForm>
    </div>
  );
}
```

## Button Types

The `SelfButton` component supports four button types:

- **primary** - Main action button (default)
- **secondary** - Secondary action button
- **danger** - Destructive action button
- **dashed** - Outlined/bordered button style

## TypeScript Support

This package includes TypeScript definitions. Import types as needed:

## Styling

The components come with default styling. Please import CSS when you use the components or you can create your own style.
```tsx
import '@leowjy/modal_js/dist/index.css';
```

## License

MIT

## Author

@leowjy

## License/Copyright
This project is licensed under the **MIT License** - see the [LICENSE.md](LICENSE.md) file for details.

## Acknowledgments
- [React](https://reactjs.org/)
- [Lucide Icons](https://lucide.dev/)

---

## Changelog

### 1.1.1 (Fix/README)
- Change CSS Styling Issues

### 1.1.0
- **New Feature**: Editable Title
  - Added `titleEdit` prop to enable inline title editing
  - Added `onTitleUpdate` callback for title change events
  - Users can double-click the title or click the edit icon to modify it
  - Includes helpful tooltip: "Double Click to Edit Title"

### 1.0.0
- Initial release
- SelfButton component with multiple types
- ModalForm component with animation support
- Multi-page modal support
- Custom footer support
