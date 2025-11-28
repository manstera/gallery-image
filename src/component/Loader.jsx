import React from 'react';
import { TailSpin } from 'react-loader-spinner';


export default function Loader() {
    return (
        <div className="loader">
            <TailSpin height="60" width="60" ariaLabel="loading" />
        </div>
    );
}
