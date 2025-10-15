"use client";
import React, { useState } from "react";

export default function MovieCard() {
    const [id, setId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const getId = async () => {
        try {
            setLoading(true);
            setError(null);
            const res = await fetch("/api/random", { cache: "no-store" });
            if (!res.ok) {
                const err = await res.json().catch(() => ({}));
                throw new Error(err.error || `Request failed with ${res.status}`);
            }
            const data = await res.json();
            setId(data.id || null);
        } catch (e) {
            setError(e.message);
            setId(null);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <div className="card">
                <h2>Random Movie ID: {id || "None"}</h2>
                {error && (
                    <p style={{ color: "red" }}>
                        Error: {error}
                    </p>
                )}
                <button className="btn btn-success" onClick={getId} disabled={loading}>
                    {loading ? "Loading..." : "Get Random Movie ID"}
                </button>
            </div>
        </div>
    );
}