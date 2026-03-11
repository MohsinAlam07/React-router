import React from 'react';
import { useLoaderData } from 'react-router';

const Users = () => {
    const users=useLoaderData();
    console.log(users);
    return (
        <div>
            This is users pages
        </div>
    );
};

export default Users;