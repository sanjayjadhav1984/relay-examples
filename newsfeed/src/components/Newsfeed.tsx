import * as React from "react";
import Story from "./Story";

import { graphql } from 'relay-runtime';

const NewsfeedQuery = graphql`
  query NewsfeedQuery {
    topStories{
      id
      ...StoryFragment
    }
  }
`;

import { useLazyLoadQuery } from "react-relay";

export default function Newsfeed({}) {
  const data = useLazyLoadQuery(
    NewsfeedQuery,
    {},
  );
  const stories = data.topStories;
  // As before:

  return (
    <div className="newsfeed">
      {stories.map((story) => (
        <Story
          key={story.id} 
          story={story}
        />
      ))}
    </div>
  );
}
