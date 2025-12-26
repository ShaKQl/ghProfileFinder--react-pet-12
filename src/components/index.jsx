import { useState, useEffect } from 'react'
import UserCard from './index-card'

import './index.css'






export default function GhProfileFinder() {
    const [username, setUsername] = useState('shakql')
    const [getInput, setGetInput] = useState('')
    const [userData, setUserData] = useState({})
    const [loading, setLoading] = useState(true)

    function handleSubmit() {
        fetGitHubUserData()
    }


    async function fetGitHubUserData() {
        setLoading(true)
        const res = await fetch(`https://api.github.com/users/${getInput || 'shakql'}`)
        if (res.status == 200) {
            const data = await res.json()
            if (data.url) {
                setUserData(data);
                console.log(data);
                setLoading(false)
            }
        }

    }

    useEffect(() => {
        fetGitHubUserData()
    }, [])

    function handleInput(text) {
        setGetInput(text)
    }

    {
        loading && <h1>Please wait while the data is loaded...</h1>
    }

    return (
        <>
            <div className="profile">
                <div className="profile-container">
                    <div className="profile-wrapper">
                        <div className="profile-input">
                            <input onChange={(e) => handleInput(e.target.value)} name="search-by-username" type="text" placeholder="Enter the username" />
                        </div>

                        <button onClick={() => handleSubmit()} className="profile-btn">Search</button>

                    </div>
                    <div className="profile-data">
                        {
                            userData !== null
                            && <UserCard user={userData} />

                        }

                    </div>
                </div>
            </div>

        </>
    )
}
















