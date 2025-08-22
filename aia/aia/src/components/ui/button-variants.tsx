import { cva } from "class-variance-authority";

export const smartButtonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        smart: "bg-smart-primary text-white shadow-smart hover:shadow-glow transition-all duration-300 ease-smart",
        "smart-secondary": "bg-slate-800/50 border border-smart-primary/30 text-smart-primary hover:bg-smart-primary/20 hover:border-smart-primary/50 transition-all duration-300",
        control: "bg-gradient-control border border-smart-primary/30 text-white hover:border-smart-primary/50 shadow-smart transition-all duration-300",
        danger: "bg-smart-danger/20 border border-smart-danger/30 text-smart-danger hover:bg-smart-danger/30 hover:border-smart-danger/50 transition-all duration-300",
        success: "bg-smart-success/20 border border-smart-success/30 text-smart-success hover:bg-smart-success/30 hover:border-smart-success/50 transition-all duration-300"
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);