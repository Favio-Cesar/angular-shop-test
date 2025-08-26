import { trigger, style, animate, transition } from "@angular/animations";
export const slideInBlurredBottom = trigger("slideInBlurredBottom", [
  transition(":enter", [
    style({
      transform: "translateY(100px)",
      opacity: 0,
      filter: "blur(10px)",
    }),
    animate(
      "0.6s cubic-bezier(0.230, 1.000, 0.320, 1.000)",
      style({
        transform: "translateY(0)",
        opacity: 1,
        filter: "blur(0)",
      })
    ),
  ]),
  transition(":leave", [
    style({
      transform: "translateY(0px)",
      opacity: 1,
      filter: "blur(10px)",
    }),
    animate(
      "0.6s cubic-bezier(0.230, 1.000, 0.320, 1.000)",
      style({
        transform: "translateY(100px)",
        opacity: 0,
        filter: "blur(0)",
      })
    ),
  ]),
])
