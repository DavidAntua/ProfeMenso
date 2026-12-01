type GreetingProp = {
    name: string
    course?:string
}

function Greeting({name, course='React'} : GreetingProp){
    return(
        <p>
            ¡Causa, {name} te damos la bienvenida a {course}.
        </p>
    )
}

export default Greeting