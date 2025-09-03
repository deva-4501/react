
import { createRoot } from "react-dom/client";
const root = createRoot(document.getElementById("root"));
//const name = "Devadharshini";
function JsxCard(){
    return(
        <div className="card">
            <nav className="navbar">
                <img className="logo" src="./src/assets/reactpic.png"></img>
                <h1 className="heading">Rules of JSX</h1>
            </nav>
            <ul className="List">
                <li>Must have a parent Element</li>
                <li>close the tag properly</li>
                <li>Use className instead of class</li>
                <li>use the className for attribute</li>
                <li>for Javascript use flower braces</li>
            </ul>
        </div>
    );
}
function Page(){
    return(
        <>
        <JsxCard/>
        <JsxCard/>
        <JsxCard/>
        </>
    );
}
root.render(<Page/>);

