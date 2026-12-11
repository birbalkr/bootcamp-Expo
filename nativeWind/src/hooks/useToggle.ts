
import { useState } from "react";

export default function useToggle(initialValue = false) {
    const [value, setValue] = useState(initialValue);

    const toggle = () => setValue((prev) => !prev);

    const open = () => setValue(true);
    const close = () => setValue(false);

    return { value, toggle, open, close };
}
