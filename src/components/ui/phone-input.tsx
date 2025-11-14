import * as React from "react"
import PhoneInput from "react-phone-number-input"
import "react-phone-number-input/style.css"
import { cn } from "@/lib/utils"

export interface PhoneInputProps
  extends Omit<React.ComponentProps<typeof PhoneInput>, "onChange"> {
  onChange?: (value: string | undefined) => void
}

const PhoneInputComponent = React.forwardRef<
  React.ElementRef<typeof PhoneInput>,
  PhoneInputProps
>(({ className, onChange, ...props }, ref) => {
  return (
    <PhoneInput
      ref={ref}
      className={cn(
        "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background text-foreground file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      onChange={onChange}
      {...props}
    />
  )
})

PhoneInputComponent.displayName = "PhoneInput"

export { PhoneInputComponent as PhoneInput }