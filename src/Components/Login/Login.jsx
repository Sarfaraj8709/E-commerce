import React from 'react'
import { useAuth0 } from '@auth0/auth0-react'

function Login() {

    const {logout} = useAuth0();

    return (
        <>
           <button
              onClick={() =>
              logout({ logoutParams: { returnTo: window.location.origin } })
              }
             className="bg-red-600 text-white px-3 py-1 rounded"
          >
             Log Out
          </button>
    </>
    )
}

export default Login
