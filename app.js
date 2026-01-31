const element = React.createElement("h1",{id:"first", className:"rahul", style:{backgroundColor:"blue", fontSize:"30px",Color:"pink"}},"hello coder army");

const element2 = React.createElement("h2",{id:"second", className:"rahul", style:{backgroundColor:"Black", fontSize:"30px",Color:"pink"}},"good morning");

const div1 = React.createElement('div',{},[element,element2])

const Reactroot = ReactDOM.createRoot(document.getElementById('root'));

Reactroot.render(div1);