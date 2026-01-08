import { PackageType } from '@/interfaces/interface';
import React, { useEffect, useState } from 'react'

export default function usePackgeData(data : PackageType[]) {
    const [packageData, setPackageData] = useState(data);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchPackageData = async () => {
        setLoading(true);
        try {
            const response = await fetch(`http://localhost:5000/package`);
            if (!response.ok) {
                throw new Error('Failed to fetch package data');
            }
            const data = await response.json();
            setPackageData(data);
        } catch (error) {
            setError('Failed to fetch package data');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPackageData();
    }, []);

    const refetch = () => fetchPackageData();


    return {
        packageData,
        loading,
        setPackageData,
        error,
        refetch,
    };
}
