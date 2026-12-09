import React,{useState , useRef} from "react";

function Component() {

    const InputRef1 = useRef(null)
    const InputRef2 = useRef(null)
    const InputRef3 = useRef(null)

    function handleClick1() {
        InputRef1.current.focus();
        InputRef1.current.style.borderRadius = '15px';
        InputRef2.current.style.borderRadius = '';
        InputRef3.current.style.borderRadius = '';
    }
    function handleClick2() {
        InputRef2.current.focus();
        InputRef1.current.style.borderRadius = '';
        InputRef2.current.style.borderRadius = '15px';
        InputRef3.current.style.borderRadius = '';
    }
    function handleClick3() {
        InputRef3.current.focus();
        InputRef1.current.style.borderRadius = '';
        InputRef2.current.style.borderRadius = '';
        InputRef3.current.style.borderRadius = '15px';
    }
    return(
        <div>
        <button onClick={handleClick1}>Click me 1</button>
        <input ref={InputRef1} />
        <button onClick={handleClick2}>Click me 2</button>
        <input ref={InputRef2} />
        <button onClick={handleClick3}>Click me 3</button>
        <input ref={InputRef3} />
        </div>
    )

}
export default Component;