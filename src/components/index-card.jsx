import { useState } from 'react'
import './index.css'






export default function UserCard({user}) {
    const { avatar_url, name, login, followers, public_repos, following, url } = user

    return <>
        <div className="user">
            <div className="user__avatar">
                <img src={avatar_url} alt="" className="user__avatar-img" />

            </div>

            <div className="user__info">
                <a href={`https://github.com/${login}`} className="user__info-link">{name || login}</a>
                
            </div>
        </div>
    </>
}














