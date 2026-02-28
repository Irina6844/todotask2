import "./Todoform.css"


function Todoform({ text, handleChangeText, addTodo, error }) {
    return (
        <>
            <div className="form">
                <input value={text} onChange={handleChangeText} className="input" placeholder="Write your task..." />
                <button onClick={addTodo} className="addButton">+</button>

                {error && <p style={{ color: 'red' }}>{error}</p>}
            </div>
        </>
    )
}

export default Todoform
