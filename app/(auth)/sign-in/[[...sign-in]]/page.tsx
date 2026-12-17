import { Suspense } from "react";
import { SignIn } from "@clerk/nextjs";

const Page = () =>{
    return(
        <Suspense fallback={null}>
            <SignIn forceRedirectUrl='' />
        </Suspense>
    )
}

export default Page;