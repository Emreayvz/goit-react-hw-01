import React from 'react'
import css from "./Profile.module.css"


export default function Profile({ username, avatar, location, tag, stats}) {
  return (
    <div className={css.container}>
      <div className={css.headertop}>
        <img src={avatar} alt="User avatar" />
        <div className={css.profileintormation}>
          <p className={css.username}>{username}</p>
          <p className={css.tag}>@{tag}</p>
          <p className={css.loaction}>{location}</p>
        </div>
      </div>

      <ul className={css.headerbottom}>
        <li className={css.listitem}>
          <span className={css.label}>Followers</span>
          <span className={css.scores}>{stats.followers}</span>
        </li>
        <li className={css.listitem}>
          <span className={css.label}>Views</span>
          <span className={css.scores}>{stats.views}</span>
        </li>
        <li className={css.listitem}>
          <span className={css.label}>Likes</span>
          <span className={css.scores}>{stats.likes}</span>
        </li>
      </ul>
    </div>
  );
}
