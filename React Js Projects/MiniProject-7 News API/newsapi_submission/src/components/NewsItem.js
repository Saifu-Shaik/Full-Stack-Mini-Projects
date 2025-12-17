import React, { Component } from "react";
import "./NewsItem.css";

class NewsItem extends Component {
  constructor(props) {
    super(props);
  }

  render() {
    const { title, description, url, urlToImage, publishedAt, source } =
      this.props.article;

    return (
      <div className="news-item">
        {urlToImage && <img src={urlToImage} alt={title} />}
        <div className="news-content">
          <h2>{title}</h2>
          <p>{description}</p>
          <p>
            <strong>Source:</strong> {source.name} | <strong>Published:</strong>{" "}
            {new Date(publishedAt).toDateString()}
          </p>
          <a href={url} target="_blank" rel="noopener noreferrer">
            Read More
          </a>
        </div>
      </div>
    );
  }
}

export default NewsItem;
