import { Component } from "react"; 


class Homeclass extends Component {
   render() {
     return (
        <div>
            <h1>Good Morning {this.props.fname}</h1>
        </div>
     )
   }
}

export default Homeclass;