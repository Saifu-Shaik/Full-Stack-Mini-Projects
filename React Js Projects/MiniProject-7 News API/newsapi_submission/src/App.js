import React, { Component } from "react";
import NewsList from "./components/NewsList";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      articles: [],
      loading: true,
      error: null,
    };
  }

  componentDidMount() {
    this.fetchNews();
  }

  fetchNews = async () => {
    const apiKey = "5917d69487c144208aa1f8e859d4fe6b";
    const url = `https://newsapi.org/v2/everything?q=apple&sortBy=popularity&apiKey=${apiKey}`;

    try {
      const response = await fetch(url);
      const data = await response.json();
      this.setState({ articles: data.articles, loading: false });
    } catch (error) {
      this.setState({ error: "Failed to fetch news.", loading: false });
    }
  };

  render() {
    const { articles, loading, error } = this.state;

    return (
      <div className="App">
        <nav class="navbar bg-body-tertiary">
          <div class="container-fluid">
            <span className="navbar-brand-left">Top Stories</span>
          </div>
        </nav>
        <br></br>
        <hr></hr>
        <h1>Live News - Apple</h1>
        {loading && <p>Loading news...</p>}
        {error && <p>{error}</p>}
        {!loading && !error && <NewsList articles={articles} />}
      </div>
    );
  }
}

export default App;
