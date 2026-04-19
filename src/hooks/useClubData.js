import { useState, useEffect } from "react";
import { fetchMembers, fetchFormations, fetchNews } from "../services/api";

export function useClubData() {
  const [members, setMembers] = useState([]);
  const [formations, setFormations] = useState([]);
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadAll = async () => {
      try {
        setLoading(true);
        setError(null);
        const [membersData, formationsData, newsData] = await Promise.all([
          fetchMembers(),
          fetchFormations(),
          fetchNews(),
        ]);
        setMembers(membersData);
        setFormations(formationsData);
        setNewsList(newsData);
      } catch (err) {
        console.error("Failed to load club data:", err);
        setError("Failed to load data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    loadAll();
  }, []);

  return { members, formations, newsList, loading, error };
}
