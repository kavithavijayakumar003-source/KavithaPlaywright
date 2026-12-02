import { test} from "@playwright/test";

test ("Validate amazon" , async({page})=>{

await page.goto("https://www.amazon.in/?&tag=googhydrabk1-21&ref=pd_sl_5szpgfto9i_e&adgrpid=155259813593&hvpone=&hvptwo=&hvadid=831286012508&hvpos=&hvnetw=g&hvrand=12944318388255469714&hvqmt=e&hvdev=c&hvdvcmdl=&hvlocint=&hvlocphy=9061927&hvtargid=kwd-64107830&hvcampaign=20577402623&hydadcr=14452_2486914&mcid=e9c68a2d0f333bcaacd29ec00843c329&hvocijid=12944318388255469714--&hvexpln=nav&gad_source=1");
const kurta = await page.getByAltText("Kurta").isVisible();
console.log(kurta);



}

)