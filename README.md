# Zynform - Modern Rule-Driven Forms

Zynform is a high-end, futuristic, and intuitive rule-driven form builder. It allows users to create complex, multi-step forms with powerful conditional logic without writing a single line of code. The project features a visually striking "black vibe" landing page with smooth GSAP animations and a clean, professional "white vibe" workspace for building and previewing forms.

## Key Features

- **Interactive Form Builder**: Drag-and-drop interface for adding and reordering form fields.
- **Powerful Rule Engine**: Create smart conditional logic to show or hide fields based on user input.
- **Multi-Step Support**: Organize complex forms into manageable steps.
- **Standardized JSON Schema**: Every form is instantly converted into a portable and flexible JSON schema.
- **Responsive Design**: Fully optimized for mobile and desktop devices.
- **Real-time Preview**: Instantly see how your form looks and behaves.
- **Persistent Storage**: Automatically saves your form progress to local storage.

## Tech Stack

- **Frontend Framework**: [Vue 3](https://vuejs.org/) (Composition API)
- **State Management**: [Pinia](https://pinia.vuejs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [GSAP](https://greensock.com/gsap/) (GreenSock Animation Platform)
- **Validation**: [Zod](https://zod.dev/)
- **Routing**: [Vue Router](https://router.vuejs.org/)
- **Icons**: [Lucide Vue Next](https://lucide.dev/)
- **Drag & Drop**: [vuedraggable](https://github.com/SortableJS/vue.draggable.next)
- **Utilities**: [UUID](https://github.com/uuidjs/uuid)

## Project Structure

- `src/components/`: Reusable Vue components (Navbar, Sidebar, Form elements, etc.)
- `src/pages/`: Main views (HomeView, FormBuilder, FormPreview)
- `src/stores/`: Pinia stores for global state management
- `src/types/`: TypeScript type definitions
- `src/utils/`: Utility functions and core logic (Rule Engine, Validation)
- `src/style.css`: Global styles and font enforcement
