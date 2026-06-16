import os
import httpx
from typing import Any, List, Dict
from dotenv import load_dotenv

load_dotenv()

class CloudflareD1:
    """Wrapper for Cloudflare D1 database API"""
    
    def __init__(self):
        self.account_id = os.getenv("CLOUDFLARE_ACCOUNT_ID")
        self.db_id = os.getenv("CLOUDFLARE_D1_DATABASE_ID")
        self.api_token = os.getenv("CLOUDFLARE_API_TOKEN")
        self.base_url = f"https://api.cloudflare.com/client/v4/accounts/{self.account_id}/d1/database/{self.db_id}"
        
    async def execute(self, query: str, params: List[Any] = None) -> Dict[str, Any]:
        """Execute a query on D1"""
        headers = {"Authorization": f"Bearer {self.api_token}"}
        
        payload = {
            "sql": query,
            "params": params or []
        }
        
        async with httpx.AsyncClient() as client:
            response = await client.post(
                f"{self.base_url}/query",
                json=payload,
                headers=headers
            )
            return response.json()
    
    async def get_session(self):
        """Return a session-like object for compatibility"""
        return self

# Initialize D1 connection
d1 = CloudflareD1()

class SessionLocal:
    """Mock session for D1"""
    async def execute(self, query, params=None):
        return await d1.execute(query, params)
    
    async def close(self):
        pass

Base = None  # Not needed for D1, but kept for compatibility
