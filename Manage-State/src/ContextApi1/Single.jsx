import { useContext } from "react"
import { ThemeContext} from "../assets/ContextBg";

function Single() {
    const {toggleMode,themeColor}=useContext(ThemeContext);

    return (
        <div>
            <button type="button" className="border p-5 mb-10 " onClick={toggleMode}>Light/Dark Mode</button>
        <div className="flex justify-center items-center gap-10">
            <div className={`w-100 h-100 flex flex-col justify-center items-center gap-5 p-10 border ${themeColor.background} ${themeColor.text}`}>
                <h1 className={`text-3xl`}>Mohammedali</h1>
                <h1 className={`text-2xl`}>My Name is mohammedali  i am completed my graduation in Bca and i am Purcuing Mca digre</h1>
            </div>
             <div className={`w-100 h-100 flex flex-col justify-center items-center gap-5 p-10 border ${themeColor.background} ${themeColor.text}`}>
                <h1 className={`text-3xl`}>Mohammedali</h1>
                <h1 className={`text-2xl`}>My Name is mohammedali  i am completed my graduation in Bca and i am Purcuing Mca digre</h1>
            </div>
             <div className={`w-100 h-100 flex flex-col justify-center items-center gap-5 p-10 border ${themeColor.background} ${themeColor.text}`}>
                <h1 className={`text-3xl`}>Mohammedali</h1>
                <h1 className={`text-2xl`}>My Name is mohammedali  i am completed my graduation in Bca and i am Purcuing Mca digre</h1>
            </div>
             <div className={`w-100 h-100 flex flex-col justify-center items-center gap-5 p-10 border ${themeColor.background} ${themeColor.text}`}>
                <h1 className={`text-3xl`}>Mohammedali</h1>
                <h1 className={`text-2xl`}>My Name is mohammedali  i am completed my graduation in Bca and i am Purcuing Mca digre</h1>
            </div>
        </div>
        </div>
    )
}

export default Single
