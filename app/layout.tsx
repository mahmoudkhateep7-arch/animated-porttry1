import { Metadata } from "next";
import { PropsWithChildren } from "react";
import AosC from "./aos";
import ReduxWrapper from "./store";


export const metadata: Metadata = {
  title: 'Shopsy'
}

export default function LayoutRoot({ children }: PropsWithChildren) {
  return (
    <html>
      <body className={``}>
        <AosC></AosC>

        <ReduxWrapper children={children}></ReduxWrapper>
      </body>
    </html>
  )
}