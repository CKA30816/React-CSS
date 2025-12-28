import React from react;
import ReactDOM from 'react-dom';
import './A2.css';

class MyStyling extends React.Component {
    render() {
        return(
<div>
<h1 className="headerstyle">Hi</h1>
<p className="mystyle">How are you</p>
</div >
);
    }
}

ReactDOM.render(<MyStyling />, document.getElementById('root'));