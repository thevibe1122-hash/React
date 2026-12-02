
function Button() {
    
    const styles = {
        button: {
            backgroundColor: "blue",
            color: "white",
            border: "none",
            borderRadius: "5px",
            padding: "10px 20px",
            cursor: "pointer"
        }
    }

    return(
        <button style={styles.button}>Click Me</button>
    )
}

export default Button