import { Ayurveda } from "./Ayurveda"
import FAQFooter from "./FAQFooter"
import { FAQHeader } from "./FAQHeader"
import { MainTab } from "./Tabs"

export const FAQHome=()=>{
    return(
        <>
        <FAQHeader/>
        <MainTab/>
        <Ayurveda/>
        <FAQFooter/>
        </>
    )
}