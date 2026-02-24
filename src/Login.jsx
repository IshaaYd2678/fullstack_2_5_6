import React from 'react';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';

const schema = yup.object().shape({
    user: yup.string().required('User is required').min(3, 'User must be at least 3 characters'),
    password: yup.string().required('Password is required').min(3, 'Password must be at least 3 characters'),
});

function Login() {

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema)
    });

    const onSubmit = (data) => {
        // Handle file upload
        if (data.profilePic && data.profilePic.length > 0) {
            alert(`File uploaded: ${data.profilePic[0].name}`);
        }
        alert('all good :)');
        // You can handle login logic here
    };

    return (
        <div>
            <h1>Login</h1>
            <form onSubmit={handleSubmit(onSubmit)}>
                <input
                    type="text"
                    placeholder="Enter User Id"
                    {...register('user')}
                />
                {errors.user && <span>{errors.user.message}</span>}
                <br /> <br />
                <input
                    type="password"
                    placeholder="Enter User Password"
                    {...register('password')}
                />
                {errors.password && <span>{errors.password.message}</span>}
                <br /> <br />
                <input
                    type="file"
                    {...register('profilePic')}
                />
                <br /> <br />
                <button type="submit">Login</button>
            </form>
        </div>
    );
}

export default Login;