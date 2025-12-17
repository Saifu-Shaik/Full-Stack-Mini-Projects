import React, { Component } from "react";
import NewsItem from "./NewsItem";
import "./NewsList.css";

class NewsList extends Component {
  constructor(props) {
    super(props);
  }

  render() {
    const { articles } = this.props;

    return (
      <div className="news-list">
        {articles.length === 0 ? (
          <p>No news found.</p>
        ) : (
          articles.map((article, index) => (
            <NewsItem key={index} article={article} />
          ))
        )}
      </div>
    );
  }
}

export default NewsList;
