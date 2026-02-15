import { cn } from "@/lib/utils"

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
    as?: React.ElementType
}

export function Container({
    className,
    as: Component = "div",
    children,
    ...props
}: ContainerProps) {
    return (
        <Component
            className={cn(
                "mx-auto w-full max-w-container px-5 md:px-8 xl:px-0", // 20px = 5 (4px*5), 32px = 8
                className
            )}
            {...props}
        >
            {children}
        </Component>
    )
}
