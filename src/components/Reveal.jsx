import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";

export const Reveal = forwardRef(function Reveal({ as: Tag = "div", className = "", children, ...props }, forwardedRef) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useImperativeHandle(forwardedRef, () => ref.current);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.16 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`reveal ${visible ? "visible" : ""} ${className}`.trim()} {...props}>
      {children}
    </Tag>
  );
});
