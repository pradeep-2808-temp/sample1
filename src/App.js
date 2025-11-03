import React from "react";
class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
    };
  }

  render() {
    return (
      <>
        <h1>Class Component</h1>
        <p>Count : {this.state.count}</p>
        <button
          onClick={() => {
            this.state = this.setState({ count: this.state.count + 1 });
          }}
        >
          Increase
        </button>
      </>
    );
  }
}

export default App;
