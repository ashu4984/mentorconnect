import json
import urllib.request
import urllib.error

url = 'http://localhost:5000/api/auth/register'
data = json.dumps({
    "fullName": "Test User",
    "email": "test4@example.com",
    "password": "password123",
    "role": "mentee"
}).encode('utf-8')

headers = {'Content-Type': 'application/json'}

req = urllib.request.Request(url, data=data, headers=headers, method='POST')

try:
    with urllib.request.urlopen(req) as response:
        print(response.read().decode('utf-8'))
except urllib.error.HTTPError as e:
    print(f"HTTP Error {e.code}: {e.read().decode('utf-8')}")
except Exception as e:
    print(f"Error: {e}")
