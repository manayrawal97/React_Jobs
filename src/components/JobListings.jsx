import React from 'react'
import { useState, useEffect } from 'react';
import JobListing from '../components/JobListing'
import Spinner from './Spinner';

const JobListings = ({ isHome = false }) => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const fetchJobs = async () => {
        console.log("ishome",isHome)
    // change it to this link after the all the things are in good "http://localhost:8000/jobs?_limit=3"
    const apiUrl = isHome
        ? '/api/jobs?_page=1&_per_page=3' 
        // ? '/api/jobs'
        : '/api/jobs';
    try {
        const res = await fetch(apiUrl);
        const data = await res.json();
        console.log('isHome value:', isHome);       // ← add this
        console.log('apiUrl used:', apiUrl);         // ← add this
        console.log('Jobs data received:', data)
        let response =isHome ?  data.data : data
        setJobs(response);
    } catch (error) {
        console.log('Error fetching data', error);
    } finally {
        setLoading(false);
    }
    };

    useEffect(() => {


        fetchJobs();
    }, [isHome]);

    return (
        <section className='bg-blue-50 px-4 py-10'>
            <div className='container-xl lg:container m-auto'>
                <h2 className='text-3xl font-bold text-indigo-500 mb-6 text-center'>
                    {isHome ? 'Recent Jobs' : 'Browse Jobs'}
                </h2>

                {loading ? (
                    <Spinner loading={loading} />
                ) : (
                    <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                        {jobs?.map((job) => (
                            <JobListing key={job.id} job={job} />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};
export default JobListings;