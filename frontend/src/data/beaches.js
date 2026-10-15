const beaches = [
  {
    "id": 1,
    "name": "Perumpally",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Perumpally, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/perumpally.jpg",
    "rating": 4.6,
    "activities": [
      "Walking",
      "Relaxation",
      "Photography",
      "Boating"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.449369,
      "latitude": 9.166844
    }
  },
  {
    "id": 2,
    "name": "Arossim Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Arossim Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/arossim-beach.jpg",
    "rating": 4.7,
    "activities": [
      "Relaxation",
      "Surfing",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.892913,
      "latitude": 15.335133
    }
  },
  {
    "id": 3,
    "name": "Firefly Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Firefly Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Sightseeing",
      "Walking"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 74.006977,
      "latitude": 15.018301
    }
  },
  {
    "id": 4,
    "name": "Blue Flag Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Blue Flag Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/blue-flag-beach.jpg",
    "rating": 4.7,
    "activities": [
      "Photography",
      "Sightseeing",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 80.248694,
      "latitude": 12.802355
    }
  },
  {
    "id": 5,
    "name": "Promenade",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Promenade in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Relaxation",
      "Swimming",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.836056,
      "latitude": 11.932167
    }
  },
  {
    "id": 6,
    "name": "Kovalam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kovalam Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/kovalam-beach.jpg",
    "rating": 4.8,
    "activities": [
      "Photography",
      "Relaxation"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.972994,
      "latitude": 8.3951
    }
  },
  {
    "id": 7,
    "name": "Tondavali-Talashil Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Tondavali-Talashil Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Relaxation",
      "Boating",
      "Surfing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.457219,
      "latitude": 16.119814
    }
  },
  {
    "id": 8,
    "name": "Hamsaladeevi / Palakayatippa Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Hamsaladeevi / Palakayatippa Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Sunset Viewing",
      "Swimming",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 81.116161,
      "latitude": 15.955602
    }
  },
  {
    "id": 9,
    "name": "Potti Subbaiaha Palem Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Potti Subbaiaha Palem Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Sunset Viewing",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 80.348244,
      "latitude": 15.75221
    }
  },
  {
    "id": 10,
    "name": "Dhaya Sea View Point",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Dhaya Sea View Point in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Boating",
      "Photography",
      "Walking"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 79.838507,
      "latitude": 11.946058
    }
  },
  {
    "id": 11,
    "name": "Pondy Sunrise Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Pondy Sunrise Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Surfing",
      "Relaxation",
      "Walking",
      "Sunset Viewing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 79.838075,
      "latitude": 11.946103
    }
  },
  {
    "id": 12,
    "name": "Onturu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Onturu Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Sunset Viewing",
      "Surfing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 84.658882,
      "latitude": 18.943449
    }
  },
  {
    "id": 13,
    "name": "Kothapeta Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Kothapeta Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Relaxation",
      "Swimming",
      "Surfing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 84.376574,
      "latitude": 18.604179
    }
  },
  {
    "id": 14,
    "name": "Bhavanapadu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Bhavanapadu Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Walking",
      "Photography",
      "Surfing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 84.356899,
      "latitude": 18.570226
    }
  },
  {
    "id": 15,
    "name": "Geddalapadu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Geddalapadu Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Relaxation",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 84.255707,
      "latitude": 18.476006
    }
  },
  {
    "id": 16,
    "name": "Eden Beach - Blue Flag Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Eden Beach - Blue Flag Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Walking",
      "Photography",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.824384,
      "latitude": 11.881449
    }
  },
  {
    "id": 17,
    "name": "Nattika Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Nattika Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Swimming",
      "Photography",
      "Surfing",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 76.082279,
      "latitude": 10.419965
    }
  },
  {
    "id": 18,
    "name": "Thanthadi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Thanthadi Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Walking",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 83.065144,
      "latitude": 17.525603
    }
  },
  {
    "id": 19,
    "name": "Beach View Point",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Beach View Point is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Boating",
      "Surfing",
      "Swimming",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 83.066124,
      "latitude": 17.525323
    }
  },
  {
    "id": 20,
    "name": "Rambilli Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Rambilli Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 82.930491,
      "latitude": 17.445919
    }
  },
  {
    "id": 21,
    "name": "Odalarevu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Odalarevu Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Relaxation",
      "Walking",
      "Sunset Viewing",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 81.977263,
      "latitude": 16.413333
    }
  },
  {
    "id": 22,
    "name": "Kihim Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Kihim Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Sunset Viewing",
      "Swimming",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 72.864686,
      "latitude": 18.724227
    }
  },
  {
    "id": 23,
    "name": "Awas Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Awas Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Walking",
      "Photography",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 72.864563,
      "latitude": 18.766058
    }
  },
  {
    "id": 24,
    "name": "Alibag Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Alibag Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Relaxation",
      "Boating"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 72.8718,
      "latitude": 18.639109
    }
  },
  {
    "id": 25,
    "name": "Puthupattinam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Puthupattinam Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Walking",
      "Photography",
      "Sightseeing",
      "Surfing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.331671,
      "latitude": 10.284775
    }
  },
  {
    "id": 26,
    "name": "Chirala Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Chirala Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Photography",
      "Swimming",
      "Sunset Viewing",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 80.382862,
      "latitude": 15.775489
    }
  },
  {
    "id": 27,
    "name": "DASHASWAMEDH GHAT",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of DASHASWAMEDH GHAT, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Photography",
      "Boating",
      "Surfing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 81.88529,
      "latitude": 25.444238
    }
  },
  {
    "id": 28,
    "name": "Custom",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Custom in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Surfing",
      "Swimming"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 72.838858,
      "latitude": 21.201771
    }
  },
  {
    "id": 29,
    "name": "IISER Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "IISER Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Walking",
      "Swimming"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 84.843897,
      "latitude": 19.19678
    }
  },
  {
    "id": 30,
    "name": "Kodi Beach Sasthan",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kodi Beach Sasthan offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Swimming",
      "Sightseeing",
      "Photography"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 74.688508,
      "latitude": 13.48442
    }
  },
  {
    "id": 31,
    "name": "Kattady Beach Chethy",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Kattady Beach Chethy, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Boating",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 76.295768,
      "latitude": 9.619294
    }
  },
  {
    "id": 32,
    "name": "Chethy Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Chethy Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Relaxation",
      "Photography",
      "Sunset Viewing",
      "Walking"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 76.295221,
      "latitude": 9.623056
    }
  },
  {
    "id": 33,
    "name": "Ramachandrapuram Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Ramachandrapuram Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Walking",
      "Swimming"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 80.31306,
      "latitude": 15.720511
    }
  },
  {
    "id": 34,
    "name": "Suryalanka Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Suryalanka Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Surfing",
      "Photography",
      "Relaxation"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 80.50883,
      "latitude": 15.839886
    }
  },
  {
    "id": 35,
    "name": "Dokulapadu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Dokulapadu Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Sunset Viewing",
      "Surfing",
      "Boating",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 84.466643,
      "latitude": 18.712447
    }
  },
  {
    "id": 36,
    "name": "Marina Beach",
    "location": "Chennai, Tamil Nadu",
    "state": "Tamil Nadu",
    "country": "India",
    "description": "One of India's most iconic beaches, known for its long shoreline, golden sands, lighthouse and vibrant coastal promenade in Chennai.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Walking",
      "Photography",
      "Sunset Viewing",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 80.283333,
      "latitude": 13.053397
    }
  },
  {
    "id": 37,
    "name": "Mahabalipuram Beach",
    "location": "Mahabalipuram, Tamil Nadu",
    "state": "Tamil Nadu",
    "country": "India",
    "description": "A scenic coastal destination combining ancient shore temples, heritage monuments, rock-cut architecture and beautiful ocean views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Surfing",
      "Walking",
      "Swimming",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 80.195979,
      "latitude": 12.609153
    }
  },
  {
    "id": 38,
    "name": "Covelong Beach",
    "location": "Chennai, Tamil Nadu",
    "state": "Tamil Nadu",
    "country": "India",
    "description": "A peaceful coastal destination along the East Coast Road known for surfing schools, tranquil waters and relaxing sea breezes.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Surfing",
      "Boating",
      "Relaxation",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 80.251911,
      "latitude": 12.772165
    }
  },
  {
    "id": 39,
    "name": "Marine Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Marine Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Walking",
      "Sunset Viewing",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.054318,
      "latitude": 17.932075
    }
  },
  {
    "id": 40,
    "name": "Okha Madhi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Okha Madhi Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Boating",
      "Surfing",
      "Swimming",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 69.101814,
      "latitude": 22.083046
    }
  },
  {
    "id": 41,
    "name": "Metweld",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Metweld is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Sightseeing",
      "Photography",
      "Surfing",
      "Walking"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 72.503121,
      "latitude": 23.078191
    }
  },
  {
    "id": 42,
    "name": "Dwarka Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Dwarka Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Walking",
      "Photography",
      "Boating",
      "Sightseeing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 68.966401,
      "latitude": 22.234636
    }
  },
  {
    "id": 43,
    "name": "Muthu Nagar New Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Muthu Nagar New Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Walking",
      "Surfing",
      "Sunset Viewing",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 78.162232,
      "latitude": 8.807523
    }
  },
  {
    "id": 44,
    "name": "Chhath Ghat",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Chhath Ghat is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Surfing",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 85.180529,
      "latitude": 25.725853
    }
  },
  {
    "id": 45,
    "name": "Kappil",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Kappil, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Surfing",
      "Relaxation",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 75.011256,
      "latitude": 12.42587
    }
  },
  {
    "id": 46,
    "name": "Trikkanad Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Trikkanad Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Boating",
      "Sightseeing",
      "Photography",
      "Surfing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 75.021405,
      "latitude": 12.411784
    }
  },
  {
    "id": 47,
    "name": "Kodi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Kodi Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Walking",
      "Swimming",
      "Photography"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 75.013568,
      "latitude": 12.420693
    }
  },
  {
    "id": 48,
    "name": "Star Inn Resort",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Star Inn Resort in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Sightseeing",
      "Photography",
      "Sunset Viewing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 87.704333,
      "latitude": 21.663274
    }
  },
  {
    "id": 49,
    "name": "Guhagar Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Guhagar Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Walking",
      "Surfing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.186481,
      "latitude": 17.485438
    }
  },
  {
    "id": 50,
    "name": "Niladri Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Niladri Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 85.835535,
      "latitude": 19.79798
    }
  },
  {
    "id": 51,
    "name": "Munakkal Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Munakkal Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Swimming",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.161993,
      "latitude": 10.180663
    }
  },
  {
    "id": 52,
    "name": "Chintapalli Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Chintapalli Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Photography",
      "Swimming",
      "Surfing",
      "Sunset Viewing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 83.657257,
      "latitude": 18.07355
    }
  },
  {
    "id": 53,
    "name": "Kothakulam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kothakulam Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Swimming",
      "Sunset Viewing",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.096035,
      "latitude": 10.385605
    }
  },
  {
    "id": 54,
    "name": "Pebble Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Pebble Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Walking",
      "Sunset Viewing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.827772,
      "latitude": 34.849948
    }
  },
  {
    "id": 55,
    "name": "Mukka",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Mukka is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Surfing",
      "Swimming",
      "Relaxation",
      "Boating"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 74.783837,
      "latitude": 13.03482
    }
  },
  {
    "id": 56,
    "name": "Blue Beach - Thekkurichi",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Blue Beach - Thekkurichi offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Walking",
      "Photography",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 77.360501,
      "latitude": 8.12037
    }
  },
  {
    "id": 57,
    "name": "Timapuram Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Timapuram Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Boating",
      "Surfing",
      "Sunset Viewing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 83.412298,
      "latitude": 17.815101
    }
  },
  {
    "id": 58,
    "name": "Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Boating",
      "Relaxation",
      "Swimming",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 83.442832,
      "latitude": 17.871111
    }
  },
  {
    "id": 59,
    "name": "RK Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "RK Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Boating",
      "Surfing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 83.39173,
      "latitude": 17.791777
    }
  },
  {
    "id": 60,
    "name": "Mypadu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Mypadu Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Relaxation",
      "Swimming"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 80.180223,
      "latitude": 14.522762
    }
  },
  {
    "id": 61,
    "name": "St.Andrews Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of St.Andrews Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Photography",
      "Swimming",
      "Boating",
      "Surfing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 76.843869,
      "latitude": 8.561559
    }
  },
  {
    "id": 62,
    "name": "Surf Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Surf Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Sightseeing",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.664942,
      "latitude": 8.791201
    }
  },
  {
    "id": 63,
    "name": "Arnala Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Arnala Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Swimming",
      "Surfing",
      "Sightseeing",
      "Photography"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 72.748848,
      "latitude": 19.45089
    }
  },
  {
    "id": 64,
    "name": "Agni Teertham",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Agni Teertham offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Swimming",
      "Sunset Viewing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.321005,
      "latitude": 9.289421
    }
  },
  {
    "id": 65,
    "name": "Pentha",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Pentha is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Photography",
      "Walking",
      "Sightseeing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 86.84418,
      "latitude": 20.579989
    }
  },
  {
    "id": 66,
    "name": "Mulvel Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Mulvel Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Surfing",
      "Boating",
      "Walking",
      "Swimming"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 69.168125,
      "latitude": 22.338073
    }
  },
  {
    "id": 67,
    "name": "Chinna Kalapet Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Chinna Kalapet Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Relaxation",
      "Sightseeing",
      "Walking",
      "Swimming"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.863081,
      "latitude": 12.018348
    }
  },
  {
    "id": 68,
    "name": "Sanguthurai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Sanguthurai Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Sightseeing",
      "Boating"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 77.425273,
      "latitude": 8.100211
    }
  },
  {
    "id": 69,
    "name": "Cansaulim Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Cansaulim Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Relaxation",
      "Walking",
      "Swimming"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.896034,
      "latitude": 15.326782
    }
  },
  {
    "id": 70,
    "name": "Utorda Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Utorda Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Swimming",
      "Surfing",
      "Relaxation",
      "Sightseeing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.898934,
      "latitude": 15.319635
    }
  },
  {
    "id": 71,
    "name": "Fatrade Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Fatrade Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Walking",
      "Photography",
      "Sightseeing",
      "Swimming"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.932602,
      "latitude": 15.207904
    }
  },
  {
    "id": 72,
    "name": "Varca Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Varca Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Surfing",
      "Relaxation",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.925924,
      "latitude": 15.232144
    }
  },
  {
    "id": 73,
    "name": "Betalbatim Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Betalbatim Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Boating",
      "Surfing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.907745,
      "latitude": 15.293192
    }
  },
  {
    "id": 74,
    "name": "Zalor Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Zalor Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Sunset Viewing",
      "Photography",
      "Surfing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.934514,
      "latitude": 15.200662
    }
  },
  {
    "id": 75,
    "name": "Balkeshwar Ghat",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Balkeshwar Ghat, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Sightseeing",
      "Walking",
      "Sunset Viewing",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 78.032169,
      "latitude": 27.220224
    }
  },
  {
    "id": 76,
    "name": "Samudra Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Samudra Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Boating",
      "Swimming",
      "Photography",
      "Surfing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 76.973206,
      "latitude": 8.39623
    }
  },
  {
    "id": 77,
    "name": "Sunset Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Sunset Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Boating",
      "Sunset Viewing",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.905031,
      "latitude": 15.301026
    }
  },
  {
    "id": 78,
    "name": "ACHRA BEACH",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of ACHRA BEACH, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Surfing",
      "Swimming"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.441968,
      "latitude": 16.178434
    }
  },
  {
    "id": 79,
    "name": "Chettuwa Azhimugam",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Chettuwa Azhimugam in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Walking",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 76.039872,
      "latitude": 10.508903
    }
  },
  {
    "id": 80,
    "name": "Choottad Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Choottad Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Relaxation",
      "Sightseeing",
      "Boating"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 75.230629,
      "latitude": 12.021209
    }
  },
  {
    "id": 81,
    "name": "Colva Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Colva Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Photography",
      "Sunset Viewing",
      "Walking"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.913727,
      "latitude": 15.275651
    }
  },
  {
    "id": 82,
    "name": "Aguada Rocky Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Aguada Rocky Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Walking",
      "Relaxation",
      "Surfing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.768097,
      "latitude": 15.491874
    }
  },
  {
    "id": 83,
    "name": "Cove Kagala",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Cove Kagala in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Photography",
      "Walking",
      "Boating"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 74.358575,
      "latitude": 14.509947
    }
  },
  {
    "id": 84,
    "name": "Taj Resort Private Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Taj Resort Private Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Walking",
      "Boating",
      "Photography",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 92.955175,
      "latitude": 11.983407
    }
  },
  {
    "id": 85,
    "name": "Baby Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Baby Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 75.360235,
      "latitude": 11.858941
    }
  },
  {
    "id": 86,
    "name": "Kattoor Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Kattoor Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Swimming",
      "Boating"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 76.305469,
      "latitude": 9.55822
    }
  },
  {
    "id": 87,
    "name": "Arattuvazhi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Arattuvazhi Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Walking",
      "Surfing",
      "Photography",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.849836,
      "latitude": 8.554441
    }
  },
  {
    "id": 88,
    "name": "Chettikulam Anuvijay Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Chettikulam Anuvijay Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Boating",
      "Photography",
      "Walking",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 77.634586,
      "latitude": 8.155886
    }
  },
  {
    "id": 89,
    "name": "Pallithura Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Pallithura Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Sightseeing",
      "Relaxation",
      "Photography",
      "Sunset Viewing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 76.856375,
      "latitude": 8.546367
    }
  },
  {
    "id": 90,
    "name": "Muthalappozhi (Crocodile) Beach, Perumathura",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Muthalappozhi (Crocodile) Beach, Perumathura is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Surfing",
      "Sunset Viewing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 76.785988,
      "latitude": 8.630911
    }
  },
  {
    "id": 91,
    "name": "Azhithala Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Azhithala Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Swimming",
      "Sightseeing",
      "Relaxation",
      "Sunset Viewing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 75.119906,
      "latitude": 12.202437
    }
  },
  {
    "id": 92,
    "name": "Bordi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Bordi Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Sightseeing",
      "Sunset Viewing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 72.732666,
      "latitude": 20.099784
    }
  },
  {
    "id": 93,
    "name": "Unniyal Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Unniyal Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Swimming",
      "Sightseeing",
      "Sunset Viewing",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 75.882361,
      "latitude": 10.918331
    }
  },
  {
    "id": 94,
    "name": "Coastal Guard Police Station",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Coastal Guard Police Station in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Walking",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 79.842359,
      "latitude": 10.911478
    }
  },
  {
    "id": 95,
    "name": "Mannalamkunnu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Mannalamkunnu Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Relaxation",
      "Surfing",
      "Swimming",
      "Boating"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 75.969298,
      "latitude": 10.65777
    }
  },
  {
    "id": 96,
    "name": "Chimbai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Chimbai Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Walking",
      "Swimming"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 72.823718,
      "latitude": 19.056221
    }
  },
  {
    "id": 97,
    "name": "Ozhinjavalappu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Ozhinjavalappu Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Sightseeing",
      "Walking",
      "Sunset Viewing",
      "Boating"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 75.094547,
      "latitude": 12.265061
    }
  },
  {
    "id": 98,
    "name": "Serenity",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Serenity in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Relaxation",
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 79.844624,
      "latitude": 11.97058
    }
  },
  {
    "id": 99,
    "name": "Pulicat Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Pulicat Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Swimming",
      "Sightseeing",
      "Photography",
      "Sunset Viewing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 80.328329,
      "latitude": 13.420925
    }
  },
  {
    "id": 100,
    "name": "Calm Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Calm Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Walking",
      "Relaxation"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 80.328833,
      "latitude": 13.407968
    }
  },
  {
    "id": 101,
    "name": "Koraikuppam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Koraikuppam Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Boating",
      "Surfing",
      "Swimming"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 80.333517,
      "latitude": 13.382315
    }
  },
  {
    "id": 102,
    "name": "Green Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Green Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Boating",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 80.338449,
      "latitude": 13.363435
    }
  },
  {
    "id": 103,
    "name": "Nandagaon Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Nandagaon Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Walking",
      "Swimming",
      "Sunset Viewing",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 72.685111,
      "latitude": 19.75952
    }
  },
  {
    "id": 104,
    "name": "Puthupattu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Puthupattu Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Swimming",
      "Surfing",
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 79.878734,
      "latitude": 12.0519
    }
  },
  {
    "id": 105,
    "name": "Hollywood Farm Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Hollywood Farm Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Surfing",
      "Photography",
      "Walking",
      "Sightseeing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 79.874959,
      "latitude": 12.043967
    }
  },
  {
    "id": 106,
    "name": "Kalapet Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kalapet Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.867443,
      "latitude": 12.028514
    }
  },
  {
    "id": 107,
    "name": "Kodikal Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kodikal Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Swimming",
      "Sightseeing",
      "Sunset Viewing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 75.617348,
      "latitude": 11.477731
    }
  },
  {
    "id": 108,
    "name": "Arupadaiveedu Temple Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Arupadaiveedu Temple Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Sightseeing",
      "Walking",
      "Relaxation",
      "Surfing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 80.269678,
      "latitude": 12.989027
    }
  },
  {
    "id": 109,
    "name": "Munda Pahar Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Munda Pahar Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Surfing",
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 92.708563,
      "latitude": 11.491498
    }
  },
  {
    "id": 110,
    "name": "Kalapathar Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kalapathar Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/kalapathar-beach.jpg",
    "rating": 4.6,
    "activities": [
      "Relaxation",
      "Sightseeing",
      "Boating",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 93.01879,
      "latitude": 11.976168
    }
  },
  {
    "id": 111,
    "name": "Elephant Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Elephant Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Boating",
      "Surfing",
      "Relaxation",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 92.944992,
      "latitude": 12.009
    }
  },
  {
    "id": 112,
    "name": "Veraval Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Veraval Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Boating",
      "Walking",
      "Relaxation"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 70.352645,
      "latitude": 20.910767
    }
  },
  {
    "id": 113,
    "name": "Elliots Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Elliots Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Surfing",
      "Walking",
      "Swimming"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 80.272883,
      "latitude": 13.000379
    }
  },
  {
    "id": 114,
    "name": "Veli Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Veli Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Relaxation",
      "Sunset Viewing",
      "Boating"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.880036,
      "latitude": 8.516462
    }
  },
  {
    "id": 115,
    "name": "Kochuveli Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kochuveli Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Surfing",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.891058,
      "latitude": 8.502785
    }
  },
  {
    "id": 116,
    "name": "Querim Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Querim Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Surfing",
      "Swimming",
      "Sightseeing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.691612,
      "latitude": 15.714408
    }
  },
  {
    "id": 117,
    "name": "Covelong Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Covelong Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Relaxation",
      "Boating",
      "Surfing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 80.251066,
      "latitude": 12.79478
    }
  },
  {
    "id": 118,
    "name": "Hosabettu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Hosabettu Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Sightseeing",
      "Walking"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 74.796574,
      "latitude": 12.973987
    }
  },
  {
    "id": 119,
    "name": "Dindi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Dindi Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Boating",
      "Sightseeing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 80.732106,
      "latitude": 15.873938
    }
  },
  {
    "id": 120,
    "name": "Manginapudi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Manginapudi Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Boating",
      "Swimming",
      "Relaxation",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 81.250327,
      "latitude": 16.254974
    }
  },
  {
    "id": 121,
    "name": "Mark Bay Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Mark Bay Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Swimming",
      "Boating",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 92.935008,
      "latitude": 12.287473
    }
  },
  {
    "id": 122,
    "name": "Dhani Nallah Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Dhani Nallah Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Walking",
      "Relaxation",
      "Photography",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 92.957313,
      "latitude": 12.614482
    }
  },
  {
    "id": 123,
    "name": "Kanhangad Kadappuram",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Kanhangad Kadappuram in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Swimming",
      "Boating",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 75.102263,
      "latitude": 12.24611
    }
  },
  {
    "id": 124,
    "name": "Veerampattinam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Veerampattinam Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Boating",
      "Relaxation",
      "Surfing",
      "Swimming"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 79.82659,
      "latitude": 11.890473
    }
  },
  {
    "id": 125,
    "name": "Kondvil Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Kondvil Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Photography",
      "Relaxation",
      "Surfing",
      "Sunset Viewing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 72.993684,
      "latitude": 18.08972
    }
  },
  {
    "id": 126,
    "name": "Black Sand Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Black Sand Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Relaxation",
      "Walking"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 76.697218,
      "latitude": 8.745274
    }
  },
  {
    "id": 127,
    "name": "Varkala Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Varkala Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Walking",
      "Swimming"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.705482,
      "latitude": 8.733062
    }
  },
  {
    "id": 128,
    "name": "Varkala South Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Varkala South Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Sunset Viewing",
      "Photography"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 76.711986,
      "latitude": 8.72499
    }
  },
  {
    "id": 129,
    "name": "Gokarna Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Gokarna Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Walking",
      "Photography",
      "Sunset Viewing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 74.310912,
      "latitude": 14.551701
    }
  },
  {
    "id": 130,
    "name": "Gokarna Kamala Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Gokarna Kamala Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Relaxation",
      "Sightseeing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 74.294357,
      "latitude": 14.59022
    }
  },
  {
    "id": 131,
    "name": "Om Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Om Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Boating",
      "Photography",
      "Swimming",
      "Walking"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 74.322676,
      "latitude": 14.519246
    }
  },
  {
    "id": 132,
    "name": "Half Moon Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Half Moon Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Surfing",
      "Walking",
      "Boating",
      "Swimming"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 74.331132,
      "latitude": 14.518019
    }
  },
  {
    "id": 133,
    "name": "Paradise Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Paradise Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Surfing",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 74.337449,
      "latitude": 14.518193
    }
  },
  {
    "id": 134,
    "name": "Kudle Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kudle Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Boating",
      "Surfing",
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 74.31563,
      "latitude": 14.52854
    }
  },
  {
    "id": 135,
    "name": "Gangavali Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Gangavali Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Walking",
      "Sunset Viewing",
      "Swimming"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 74.290753,
      "latitude": 14.602133
    }
  },
  {
    "id": 136,
    "name": "Radhanagar Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Radhanagar Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Sunset Viewing",
      "Boating",
      "Relaxation"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 92.950406,
      "latitude": 11.984097
    }
  },
  {
    "id": 137,
    "name": "Baga Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Baga Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Sightseeing",
      "Relaxation"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.750585,
      "latitude": 15.557753
    }
  },
  {
    "id": 138,
    "name": "Calangute Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Calangute Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Surfing",
      "Relaxation"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.755151,
      "latitude": 15.543869
    }
  },
  {
    "id": 139,
    "name": "Tulum Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Tulum Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Relaxation",
      "Walking",
      "Photography",
      "Boating"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.744729,
      "latitude": 15.562761
    }
  },
  {
    "id": 140,
    "name": "Bhogave/Kolwel Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Bhogave/Kolwel Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Relaxation",
      "Sightseeing",
      "Walking"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.505414,
      "latitude": 15.954284
    }
  },
  {
    "id": 141,
    "name": "Vettakada Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Vettakada Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Photography",
      "Walking",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 76.68269,
      "latitude": 8.768116
    }
  },
  {
    "id": 142,
    "name": "Majali Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Majali Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Photography",
      "Walking",
      "Relaxation",
      "Surfing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 74.103216,
      "latitude": 14.878014
    }
  },
  {
    "id": 143,
    "name": "Colomb Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Colomb Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Surfing",
      "Relaxation"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 74.027562,
      "latitude": 15.002526
    }
  },
  {
    "id": 144,
    "name": "Palolem Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Palolem Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Relaxation",
      "Boating",
      "Sunset Viewing",
      "Walking"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 74.02228,
      "latitude": 15.009768
    }
  },
  {
    "id": 145,
    "name": "Thaikal Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Thaikal Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Sunset Viewing",
      "Boating",
      "Surfing",
      "Relaxation"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 76.288095,
      "latitude": 9.705733
    }
  },
  {
    "id": 146,
    "name": "Kollam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Kollam Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Sightseeing",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.589018,
      "latitude": 8.875194
    }
  },
  {
    "id": 147,
    "name": "Mandavi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Mandavi Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Boating",
      "Sunset Viewing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.283228,
      "latitude": 16.990542
    }
  },
  {
    "id": 148,
    "name": "Vellanathuruth Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Vellanathuruth Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Surfing",
      "Swimming",
      "Walking",
      "Relaxation"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.51972,
      "latitude": 9.013837
    }
  },
  {
    "id": 149,
    "name": "Vellanathuruthu",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Vellanathuruthu is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Boating",
      "Photography",
      "Sightseeing",
      "Surfing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.516688,
      "latitude": 9.02251
    }
  },
  {
    "id": 150,
    "name": "Polem Hidden Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Polem Hidden Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Relaxation",
      "Walking",
      "Sunset Viewing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 74.077678,
      "latitude": 14.9106
    }
  },
  {
    "id": 151,
    "name": "Prabhadevi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Prabhadevi Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Boating",
      "Photography",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 72.825463,
      "latitude": 19.018409
    }
  },
  {
    "id": 152,
    "name": "Papanasam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Papanasam Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Sightseeing",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 76.702635,
      "latitude": 8.73636
    }
  },
  {
    "id": 153,
    "name": "Dadar Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Dadar Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Swimming",
      "Walking"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 72.830073,
      "latitude": 19.021517
    }
  },
  {
    "id": 154,
    "name": "Subramaniya Swamy Kovil Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Subramaniya Swamy Kovil Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Surfing",
      "Sunset Viewing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 78.127197,
      "latitude": 8.492656
    }
  },
  {
    "id": 155,
    "name": "Thiruchendur Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Thiruchendur Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Walking",
      "Photography",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 78.113707,
      "latitude": 8.477497
    }
  },
  {
    "id": 156,
    "name": "Hollant Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Hollant Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Surfing",
      "Swimming"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.862076,
      "latitude": 15.369657
    }
  },
  {
    "id": 157,
    "name": "Triveni Sangam",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Triveni Sangam is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Surfing",
      "Swimming",
      "Boating"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 77.550452,
      "latitude": 8.077971
    }
  },
  {
    "id": 158,
    "name": "Arthunkal Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Arthunkal Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Sightseeing",
      "Walking",
      "Surfing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.291801,
      "latitude": 9.661757
    }
  },
  {
    "id": 159,
    "name": "Thumpoly Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Thumpoly Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Boating",
      "Surfing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 76.311859,
      "latitude": 9.519571
    }
  },
  {
    "id": 160,
    "name": "Perumpally Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Perumpally Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Walking",
      "Photography",
      "Sightseeing",
      "Swimming"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.448524,
      "latitude": 9.168246
    }
  },
  {
    "id": 161,
    "name": "Padubidri",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Padubidri is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Surfing",
      "Relaxation",
      "Sunset Viewing",
      "Swimming"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 74.76588,
      "latitude": 13.116164
    }
  },
  {
    "id": 162,
    "name": "Ubhrat Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Ubhrat Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Sightseeing",
      "Swimming",
      "Boating"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 72.729787,
      "latitude": 21.016949
    }
  },
  {
    "id": 163,
    "name": "Puthanthodu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Puthanthodu Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Sightseeing",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.263013,
      "latitude": 9.869588
    }
  },
  {
    "id": 164,
    "name": "Fort Kochi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Fort Kochi Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Boating",
      "Swimming",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 76.239812,
      "latitude": 9.967092
    }
  },
  {
    "id": 165,
    "name": "Zone 1",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Zone 1 is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Sightseeing",
      "Photography",
      "Walking"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 76.238485,
      "latitude": 9.966025
    }
  },
  {
    "id": 166,
    "name": "Udaypur Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Udaypur Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Swimming",
      "Surfing",
      "Sightseeing",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 87.484853,
      "latitude": 21.610661
    }
  },
  {
    "id": 167,
    "name": "South Anjuna Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of South Anjuna Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Relaxation",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.741817,
      "latitude": 15.569013
    }
  },
  {
    "id": 168,
    "name": "Shiroor Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Shiroor Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Sunset Viewing",
      "Surfing",
      "Walking",
      "Boating"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 74.590915,
      "latitude": 13.90599
    }
  },
  {
    "id": 169,
    "name": "Quegdevelim Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Quegdevelim Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Walking",
      "Swimming",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.798226,
      "latitude": 15.497529
    }
  },
  {
    "id": 170,
    "name": "Kegdole Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kegdole Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Walking",
      "Sunset Viewing",
      "Photography",
      "Surfing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.807657,
      "latitude": 15.496051
    }
  },
  {
    "id": 171,
    "name": "Uddo Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Uddo Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Swimming",
      "Walking",
      "Photography",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.750978,
      "latitude": 15.619951
    }
  },
  {
    "id": 172,
    "name": "Devghali Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Devghali Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Sunset Viewing",
      "Walking",
      "Swimming",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.310076,
      "latitude": 16.726573
    }
  },
  {
    "id": 173,
    "name": "Mervi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Mervi Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Swimming",
      "Walking"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.294008,
      "latitude": 16.838511
    }
  },
  {
    "id": 174,
    "name": "Kurli Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Kurli Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Walking",
      "Photography",
      "Relaxation"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.291854,
      "latitude": 16.956485
    }
  },
  {
    "id": 175,
    "name": "Pondy Marina Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Pondy Marina Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Sunset Viewing",
      "Relaxation"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.828875,
      "latitude": 11.9099
    }
  },
  {
    "id": 176,
    "name": "Thoppuvilai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Thoppuvilai Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Walking",
      "Swimming",
      "Sunset Viewing",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 77.965945,
      "latitude": 8.328986
    }
  },
  {
    "id": 177,
    "name": "Charankattu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Charankattu Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Sightseeing",
      "Photography",
      "Surfing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 76.294042,
      "latitude": 9.645118
    }
  },
  {
    "id": 178,
    "name": "Thiruvizha Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Thiruvizha Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Sightseeing",
      "Swimming"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 76.294515,
      "latitude": 9.64051
    }
  },
  {
    "id": 179,
    "name": "Alappuzha Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Alappuzha Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Walking",
      "Photography",
      "Boating"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 76.318831,
      "latitude": 9.487827
    }
  },
  {
    "id": 180,
    "name": "Nandana Roc Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Nandana Roc Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Surfing",
      "Boating"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 69.29286,
      "latitude": 22.129882
    }
  },
  {
    "id": 181,
    "name": "Arattuvazhi",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Arattuvazhi is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Photography",
      "Relaxation"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.285955,
      "latitude": 9.728089
    }
  },
  {
    "id": 182,
    "name": "Azheekkal Chennam",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Azheekkal Chennam in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Swimming",
      "Sunset Viewing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 76.293349,
      "latitude": 9.650604
    }
  },
  {
    "id": 183,
    "name": "Thalai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Thalai Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Boating",
      "Swimming"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 75.508053,
      "latitude": 11.731268
    }
  },
  {
    "id": 184,
    "name": "Punnaikayal Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Punnaikayal Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Boating",
      "Sunset Viewing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 78.127895,
      "latitude": 8.634313
    }
  },
  {
    "id": 185,
    "name": "Anjuna Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Anjuna Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Swimming",
      "Boating",
      "Relaxation"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.739846,
      "latitude": 15.576315
    }
  },
  {
    "id": 186,
    "name": "Sinquerim Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Sinquerim Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Sunset Viewing",
      "Boating",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.7674,
      "latitude": 15.501635
    }
  },
  {
    "id": 187,
    "name": "Dream Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Dream Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Photography",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.732794,
      "latitude": 15.606051
    }
  },
  {
    "id": 188,
    "name": "Aguada Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Aguada Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Sunset Viewing",
      "Swimming",
      "Sightseeing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.76719,
      "latitude": 15.498919
    }
  },
  {
    "id": 189,
    "name": "Chapora Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Chapora Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Sunset Viewing",
      "Surfing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.740181,
      "latitude": 15.606615
    }
  },
  {
    "id": 190,
    "name": "Agonda Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Agonda Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Walking",
      "Photography",
      "Relaxation",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.985586,
      "latitude": 15.043783
    }
  },
  {
    "id": 191,
    "name": "Patnem Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Patnem Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Relaxation",
      "Photography",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 74.033075,
      "latitude": 14.99759
    }
  },
  {
    "id": 192,
    "name": "Rajbag Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Rajbag Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Walking",
      "Boating"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 74.037189,
      "latitude": 14.989273
    }
  },
  {
    "id": 193,
    "name": "Edavanakkadu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Edavanakkadu Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 76.19472,
      "latitude": 10.081427
    }
  },
  {
    "id": 194,
    "name": "Pazhangadu Puthan Kadappuram",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Pazhangadu Puthan Kadappuram offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Walking",
      "Photography",
      "Sunset Viewing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 76.194294,
      "latitude": 10.083369
    }
  },
  {
    "id": 195,
    "name": "Manapad Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Manapad Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Walking",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 78.058995,
      "latitude": 8.370758
    }
  },
  {
    "id": 196,
    "name": "Aalanthalai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Aalanthalai Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Sunset Viewing",
      "Relaxation",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 78.09972,
      "latitude": 8.463715
    }
  },
  {
    "id": 197,
    "name": "Kulasekharapatnam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Kulasekharapatnam Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Sunset Viewing",
      "Sightseeing",
      "Boating",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 78.059491,
      "latitude": 8.397362
    }
  },
  {
    "id": 198,
    "name": "Periyathalai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Periyathalai Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Relaxation",
      "Photography",
      "Swimming"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 77.971088,
      "latitude": 8.332425
    }
  },
  {
    "id": 199,
    "name": "Kuttam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kuttam Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Surfing",
      "Sightseeing",
      "Relaxation"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 77.945514,
      "latitude": 8.309507
    }
  },
  {
    "id": 200,
    "name": "Kooduthalai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Kooduthalai Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Swimming",
      "Boating"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 77.928739,
      "latitude": 8.29947
    }
  },
  {
    "id": 201,
    "name": "Koottappanai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Koottappanai Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Walking",
      "Photography",
      "Sunset Viewing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 77.90804,
      "latitude": 8.289607
    }
  },
  {
    "id": 202,
    "name": "Karasuthu Uvari Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Karasuthu Uvari Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Photography",
      "Walking",
      "Swimming"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 77.900632,
      "latitude": 8.285549
    }
  },
  {
    "id": 203,
    "name": "Uvari Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Uvari Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Swimming",
      "Sunset Viewing",
      "Boating"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 77.889906,
      "latitude": 8.27484
    }
  },
  {
    "id": 204,
    "name": "Kunadal Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kunadal Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Relaxation",
      "Photography",
      "Swimming",
      "Sightseeing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 77.849251,
      "latitude": 8.256669
    }
  },
  {
    "id": 205,
    "name": "Kodavilai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Kodavilai Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Walking",
      "Photography",
      "Swimming"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 77.83802,
      "latitude": 8.252294
    }
  },
  {
    "id": 206,
    "name": "Navaladi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Navaladi Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Sunset Viewing",
      "Walking",
      "Relaxation",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 77.829617,
      "latitude": 8.249847
    }
  },
  {
    "id": 207,
    "name": "Vijaya Pathi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Vijaya Pathi Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Surfing",
      "Walking",
      "Boating"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 77.758137,
      "latitude": 8.188332
    }
  },
  {
    "id": 208,
    "name": "Idinthakarai West Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Idinthakarai West Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Boating",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 77.735853,
      "latitude": 8.173798
    }
  },
  {
    "id": 209,
    "name": "Kudankulam Kappaladi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kudankulam Kappaladi Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Swimming",
      "Boating"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 77.681075,
      "latitude": 8.161418
    }
  },
  {
    "id": 210,
    "name": "Panjal Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Panjal Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Swimming",
      "Surfing",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 77.659138,
      "latitude": 8.158633
    }
  },
  {
    "id": 211,
    "name": "Perumanal Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Perumanal Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Relaxation",
      "Surfing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 77.646839,
      "latitude": 8.158504
    }
  },
  {
    "id": 212,
    "name": "Chettikulam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Chettikulam Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Photography",
      "Relaxation",
      "Walking"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 77.616192,
      "latitude": 8.151261
    }
  },
  {
    "id": 213,
    "name": "Ethankadu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Ethankadu Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Swimming",
      "Boating"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 77.590762,
      "latitude": 8.142429
    }
  },
  {
    "id": 214,
    "name": "Chettikulam Pannai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Chettikulam Pannai Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 77.608431,
      "latitude": 8.148846
    }
  },
  {
    "id": 215,
    "name": "Rasthakaadu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Rasthakaadu Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Swimming",
      "Relaxation",
      "Sunset Viewing",
      "Boating"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 77.5793,
      "latitude": 8.137298
    }
  },
  {
    "id": 216,
    "name": "Leepuram Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Leepuram Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Swimming",
      "Surfing",
      "Photography",
      "Sunset Viewing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 77.557452,
      "latitude": 8.111561
    }
  },
  {
    "id": 217,
    "name": "Mullakkadu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Mullakkadu Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Swimming",
      "Boating",
      "Walking",
      "Relaxation"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 78.163316,
      "latitude": 8.735097
    }
  },
  {
    "id": 218,
    "name": "Tharuvai Kulam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Tharuvai Kulam Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Boating",
      "Photography",
      "Sunset Viewing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 78.178452,
      "latitude": 8.891843
    }
  },
  {
    "id": 219,
    "name": "Pattanamarudur Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Pattanamarudur Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Boating",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 78.185494,
      "latitude": 8.921534
    }
  },
  {
    "id": 220,
    "name": "Sippikulam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Sippikulam Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Sunset Viewing",
      "Boating"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 78.253749,
      "latitude": 8.994911
    }
  },
  {
    "id": 221,
    "name": "Keelavaipar Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Keelavaipar Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Relaxation",
      "Sightseeing",
      "Boating"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 78.2631,
      "latitude": 9.001091
    }
  },
  {
    "id": 222,
    "name": "Kalaignanapuram Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kalaignanapuram Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Walking",
      "Boating",
      "Photography",
      "Sunset Viewing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 78.278667,
      "latitude": 9.010974
    }
  },
  {
    "id": 223,
    "name": "Pachaiyapuram",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Pachaiyapuram offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Walking",
      "Photography",
      "Surfing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 78.346592,
      "latitude": 9.058991
    }
  },
  {
    "id": 224,
    "name": "Vembar Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Vembar Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Walking",
      "Boating",
      "Surfing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 78.366178,
      "latitude": 9.077416
    }
  },
  {
    "id": 225,
    "name": "North Vembar Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "North Vembar Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Relaxation",
      "Sunset Viewing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 78.368782,
      "latitude": 9.080018
    }
  },
  {
    "id": 226,
    "name": "Suganya Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Suganya Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Sunset Viewing",
      "Sightseeing",
      "Walking"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 78.376511,
      "latitude": 9.086411
    }
  },
  {
    "id": 227,
    "name": "Mangala Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Mangala Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Walking",
      "Boating",
      "Relaxation"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 78.386734,
      "latitude": 9.094074
    }
  },
  {
    "id": 228,
    "name": "Sayalkudi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Sayalkudi Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Relaxation",
      "Photography",
      "Sightseeing",
      "Boating"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 78.480588,
      "latitude": 9.127597
    }
  },
  {
    "id": 229,
    "name": "Mariyur Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Mariyur Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Walking",
      "Photography",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 78.536022,
      "latitude": 9.136522
    }
  },
  {
    "id": 230,
    "name": "Ervadi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Ervadi Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Boating",
      "Photography",
      "Surfing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 78.720034,
      "latitude": 9.197535
    }
  },
  {
    "id": 231,
    "name": "Sethu Kkarai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Sethu Kkarai Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Sunset Viewing",
      "Relaxation",
      "Boating",
      "Surfing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 78.843508,
      "latitude": 9.248284
    }
  },
  {
    "id": 232,
    "name": "Kasim Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kasim Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Swimming",
      "Surfing",
      "Boating",
      "Sightseeing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 78.912047,
      "latitude": 9.253727
    }
  },
  {
    "id": 233,
    "name": "Kadalkuli Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kadalkuli Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Walking",
      "Photography",
      "Boating"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 78.920984,
      "latitude": 9.262907
    }
  },
  {
    "id": 234,
    "name": "Nochiyurani Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Nochiyurani Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Sightseeing",
      "Photography"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 79.035688,
      "latitude": 9.266831
    }
  },
  {
    "id": 235,
    "name": "Uchipuli Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Uchipuli Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Surfing",
      "Relaxation",
      "Swimming"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.02852,
      "latitude": 9.322511
    }
  },
  {
    "id": 236,
    "name": "Attangarai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Attangarai Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Photography",
      "Boating"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 78.995431,
      "latitude": 9.348907
    }
  },
  {
    "id": 237,
    "name": "Alagankulam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Alagankulam Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Sightseeing",
      "Photography",
      "Swimming",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 78.973081,
      "latitude": 9.36994
    }
  },
  {
    "id": 238,
    "name": "Panaikulam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Panaikulam Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Boating",
      "Sightseeing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 78.959702,
      "latitude": 9.384075
    }
  },
  {
    "id": 239,
    "name": "Puduvalasai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Puduvalasai Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Swimming",
      "Walking",
      "Photography",
      "Sunset Viewing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 78.947152,
      "latitude": 9.397779
    }
  },
  {
    "id": 240,
    "name": "Athiyuthu Beach Area",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Athiyuthu Beach Area, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Relaxation",
      "Swimming",
      "Photography",
      "Surfing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 78.930517,
      "latitude": 9.417617
    }
  },
  {
    "id": 241,
    "name": "Palanivalasai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Palanivalasai Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Photography",
      "Walking",
      "Relaxation",
      "Swimming"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 78.924725,
      "latitude": 9.425866
    }
  },
  {
    "id": 242,
    "name": "Kallamoli Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Kallamoli Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Sightseeing",
      "Photography",
      "Surfing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 78.083956,
      "latitude": 8.444056
    }
  },
  {
    "id": 243,
    "name": "Muthuregunathapuram Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Muthuregunathapuram Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Relaxation",
      "Walking",
      "Sunset Viewing",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 78.91419,
      "latitude": 9.505765
    }
  },
  {
    "id": 244,
    "name": "Morpannai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Morpannai Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Sunset Viewing",
      "Sightseeing",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 78.93489,
      "latitude": 9.608332
    }
  },
  {
    "id": 245,
    "name": "Karankkadu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Karankkadu Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Boating",
      "Walking",
      "Photography",
      "Relaxation"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 78.966005,
      "latitude": 9.647571
    }
  },
  {
    "id": 246,
    "name": "Mullimunai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Mullimunai Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Sightseeing",
      "Surfing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 78.970592,
      "latitude": 9.658586
    }
  },
  {
    "id": 247,
    "name": "Pattinam Becah",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Pattinam Becah is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Surfing",
      "Relaxation"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 78.977136,
      "latitude": 9.68169
    }
  },
  {
    "id": 248,
    "name": "M.R. Pattinam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "M.R. Pattinam Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Boating",
      "Swimming",
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 79.037386,
      "latitude": 9.763039
    }
  },
  {
    "id": 249,
    "name": "Kodiyakkarai",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Kodiyakkarai in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Relaxation",
      "Walking"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 79.258016,
      "latitude": 10.04152
    }
  },
  {
    "id": 250,
    "name": "Keelathottam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Keelathottam Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Photography",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.371526,
      "latitude": 10.297528
    }
  },
  {
    "id": 251,
    "name": "Vedaranyam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Vedaranyam Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Relaxation",
      "Sunset Viewing",
      "Boating"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 79.87116,
      "latitude": 10.375621
    }
  },
  {
    "id": 252,
    "name": "Arukattuthurai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Arukattuthurai Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Photography",
      "Walking",
      "Relaxation",
      "Swimming"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 79.869037,
      "latitude": 10.391384
    }
  },
  {
    "id": 253,
    "name": "Pushpavanam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Pushpavanam Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Boating",
      "Walking",
      "Photography",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 79.863764,
      "latitude": 10.452977
    }
  },
  {
    "id": 254,
    "name": "Vellapanam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Vellapanam Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Sightseeing",
      "Surfing",
      "Boating"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.861472,
      "latitude": 10.51993
    }
  },
  {
    "id": 255,
    "name": "Vanavanmahadevi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Vanavanmahadevi Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Sightseeing",
      "Boating",
      "Surfing",
      "Swimming"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.860758,
      "latitude": 10.530052
    }
  },
  {
    "id": 256,
    "name": "Poovai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Poovai Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Walking",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.853925,
      "latitude": 10.644436
    }
  },
  {
    "id": 257,
    "name": "Seruthur Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Seruthur Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Boating",
      "Relaxation"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 79.852327,
      "latitude": 10.675619
    }
  },
  {
    "id": 258,
    "name": "Akkaraipettai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Akkaraipettai Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Relaxation",
      "Sunset Viewing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.850865,
      "latitude": 10.748896
    }
  },
  {
    "id": 259,
    "name": "Nambiyar Nagar Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Nambiyar Nagar Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Swimming",
      "Photography",
      "Boating"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 79.850791,
      "latitude": 10.777828
    }
  },
  {
    "id": 260,
    "name": "Nagapattinam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Nagapattinam Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Relaxation",
      "Swimming",
      "Photography"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 79.850542,
      "latitude": 10.786027
    }
  },
  {
    "id": 261,
    "name": "Nagore Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Nagore Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Surfing",
      "Swimming",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.850815,
      "latitude": 10.812903
    }
  },
  {
    "id": 262,
    "name": "Pattinacherry Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Pattinacherry Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Boating",
      "Surfing",
      "Walking"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 79.851924,
      "latitude": 10.882883
    }
  },
  {
    "id": 263,
    "name": "Kilinjalmedu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kilinjalmedu Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Sightseeing",
      "Swimming",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 79.852875,
      "latitude": 10.94665
    }
  },
  {
    "id": 264,
    "name": "Akkampettai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Akkampettai Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Walking",
      "Photography",
      "Relaxation",
      "Surfing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.853592,
      "latitude": 10.971214
    }
  },
  {
    "id": 265,
    "name": "Emerald Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Emerald Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Photography",
      "Relaxation",
      "Swimming",
      "Surfing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 79.853943,
      "latitude": 10.980955
    }
  },
  {
    "id": 266,
    "name": "Chandirapadi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Chandirapadi Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Photography",
      "Relaxation"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 79.854667,
      "latitude": 10.999332
    }
  },
  {
    "id": 267,
    "name": "Tharangambadi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Tharangambadi Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Sunset Viewing",
      "Boating",
      "Surfing",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 79.856117,
      "latitude": 11.028533
    }
  },
  {
    "id": 268,
    "name": "Poompuhar Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Poompuhar Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Swimming",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.857482,
      "latitude": 11.147864
    }
  },
  {
    "id": 269,
    "name": "Tirumullaivasal Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Tirumullaivasal Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Photography",
      "Surfing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 79.847646,
      "latitude": 11.237772
    }
  },
  {
    "id": 270,
    "name": "New Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of New Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Boating",
      "Relaxation",
      "Surfing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.845081,
      "latitude": 11.248132
    }
  },
  {
    "id": 271,
    "name": "Toduvai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Toduvai Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Relaxation",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 79.840596,
      "latitude": 11.272301
    }
  },
  {
    "id": 272,
    "name": "Kolaiyar Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kolaiyar Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Photography",
      "Boating",
      "Sunset Viewing",
      "Relaxation"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.837214,
      "latitude": 11.293162
    }
  },
  {
    "id": 273,
    "name": "Chinnakottaimedu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Chinnakottaimedu Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Photography",
      "Swimming",
      "Sightseeing",
      "Walking"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 79.836066,
      "latitude": 11.304951
    }
  },
  {
    "id": 274,
    "name": "Kotayamedu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kotayamedu Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Sightseeing",
      "Photography",
      "Relaxation",
      "Walking"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 79.835459,
      "latitude": 11.322855
    }
  },
  {
    "id": 275,
    "name": "Mandavamedu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Mandavamedu Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Boating",
      "Sunset Viewing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.836103,
      "latitude": 11.331936
    }
  },
  {
    "id": 276,
    "name": "Palaiyar Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Palaiyar Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Boating",
      "Sightseeing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 79.833813,
      "latitude": 11.354452
    }
  },
  {
    "id": 277,
    "name": "Kodiyampalaiyam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kodiyampalaiyam Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Relaxation",
      "Surfing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 79.821463,
      "latitude": 11.38366
    }
  },
  {
    "id": 278,
    "name": "Chidambaram Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Chidambaram Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Photography",
      "Sightseeing",
      "Relaxation",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.814244,
      "latitude": 11.40786
    }
  },
  {
    "id": 279,
    "name": "Chinna Vaaikaal Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Chinna Vaaikaal Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Sunset Viewing",
      "Relaxation",
      "Boating"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 79.800932,
      "latitude": 11.449153
    }
  },
  {
    "id": 280,
    "name": "Chinnur Puthupettai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Chinnur Puthupettai Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Photography",
      "Swimming",
      "Boating"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.769949,
      "latitude": 11.518201
    }
  },
  {
    "id": 281,
    "name": "Silver Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Silver Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Sunset Viewing",
      "Walking",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 79.765835,
      "latitude": 11.527094
    }
  },
  {
    "id": 282,
    "name": "Annapan Pettai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Annapan Pettai Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Boating",
      "Sunset Viewing",
      "Surfing",
      "Swimming"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.757661,
      "latitude": 11.573389
    }
  },
  {
    "id": 283,
    "name": "Reddiyar Pettai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Reddiyar Pettai Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Surfing",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.757574,
      "latitude": 11.578128
    }
  },
  {
    "id": 284,
    "name": "Ayyampettai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Ayyampettai Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Relaxation",
      "Swimming",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 79.757051,
      "latitude": 11.589697
    }
  },
  {
    "id": 285,
    "name": "Alapakkam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Alapakkam Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Relaxation",
      "Boating"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 79.75814,
      "latitude": 11.597883
    }
  },
  {
    "id": 286,
    "name": "Periyakuppam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Periyakuppam Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Relaxation",
      "Walking",
      "Swimming",
      "Photography"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 79.758289,
      "latitude": 11.60465
    }
  },
  {
    "id": 287,
    "name": "Alapakkam Private Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Alapakkam Private Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Swimming",
      "Sunset Viewing",
      "Surfing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 79.759081,
      "latitude": 11.6103
    }
  },
  {
    "id": 288,
    "name": "Nanjai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Nanjai Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Walking",
      "Photography",
      "Boating",
      "Relaxation"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.759526,
      "latitude": 11.613743
    }
  },
  {
    "id": 289,
    "name": "T. M. Pettai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "T. M. Pettai Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Surfing",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 79.760372,
      "latitude": 11.620324
    }
  },
  {
    "id": 290,
    "name": "Chitrai Pettai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Chitrai Pettai Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Boating",
      "Walking",
      "Relaxation",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 79.763545,
      "latitude": 11.638594
    }
  },
  {
    "id": 291,
    "name": "Raasapettai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Raasapettai Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Sightseeing",
      "Photography",
      "Boating",
      "Sunset Viewing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 79.7726,
      "latitude": 11.681963
    }
  },
  {
    "id": 292,
    "name": "Sangolikuppam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Sangolikuppam Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Walking",
      "Swimming",
      "Sightseeing",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 79.774095,
      "latitude": 11.68802
    }
  },
  {
    "id": 293,
    "name": "Narambai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Narambai Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Surfing",
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 79.801046,
      "latitude": 11.811623
    }
  },
  {
    "id": 294,
    "name": "Panitithu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Panitithu Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Swimming",
      "Sightseeing",
      "Surfing",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 79.805293,
      "latitude": 11.827601
    }
  },
  {
    "id": 295,
    "name": "Nallavadu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Nallavadu Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Sightseeing",
      "Relaxation"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 79.812769,
      "latitude": 11.854307
    }
  },
  {
    "id": 296,
    "name": "Chettinagar Rock Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Chettinagar Rock Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Sunset Viewing",
      "Relaxation",
      "Swimming",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.909903,
      "latitude": 12.103541
    }
  },
  {
    "id": 297,
    "name": "Chettinagar Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Chettinagar Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 79.916024,
      "latitude": 12.112768
    }
  },
  {
    "id": 298,
    "name": "Anumanthai Kuppam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Anumanthai Kuppam Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Boating",
      "Sunset Viewing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.921212,
      "latitude": 12.120739
    }
  },
  {
    "id": 299,
    "name": "French Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of French Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Sightseeing",
      "Sunset Viewing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 79.936321,
      "latitude": 12.144812
    }
  },
  {
    "id": 300,
    "name": "Thirtavari Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Thirtavari Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Photography",
      "Walking",
      "Swimming"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 79.969597,
      "latitude": 12.194299
    }
  },
  {
    "id": 301,
    "name": "Marakkanam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Marakkanam Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Walking",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.990521,
      "latitude": 12.226855
    }
  },
  {
    "id": 302,
    "name": "Alambarai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Alambarai Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Walking",
      "Photography",
      "Relaxation"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 80.014826,
      "latitude": 12.268664
    }
  },
  {
    "id": 303,
    "name": "Kottivakkam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Kottivakkam Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Sunset Viewing",
      "Swimming"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 80.265857,
      "latitude": 12.970601
    }
  },
  {
    "id": 304,
    "name": "CKF Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "CKF Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Sightseeing",
      "Boating",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.893387,
      "latitude": 15.420727
    }
  },
  {
    "id": 305,
    "name": "Agassaim Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Agassaim Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Walking",
      "Photography",
      "Sunset Viewing",
      "Surfing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.887473,
      "latitude": 15.429663
    }
  },
  {
    "id": 306,
    "name": "Ashvem Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Ashvem Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Relaxation",
      "Surfing",
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.716908,
      "latitude": 15.646449
    }
  },
  {
    "id": 307,
    "name": "Muzhapilangad Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Muzhapilangad Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Sightseeing",
      "Swimming",
      "Boating"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 75.12183,
      "latitude": 12.1972
    }
  },
  {
    "id": 308,
    "name": "Chembirika Rock And Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Chembirika Rock And Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Relaxation",
      "Swimming",
      "Sunset Viewing",
      "Boating"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 74.998608,
      "latitude": 12.450107
    }
  },
  {
    "id": 309,
    "name": "Aasare Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Aasare Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Sunset Viewing",
      "Walking",
      "Swimming"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 74.696607,
      "latitude": 13.390686
    }
  },
  {
    "id": 310,
    "name": "Odayam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Odayam Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Walking",
      "Swimming"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 76.693514,
      "latitude": 8.750761
    }
  },
  {
    "id": 311,
    "name": "Hawa Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Hawa Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Swimming",
      "Sunset Viewing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.975414,
      "latitude": 8.389187
    }
  },
  {
    "id": 312,
    "name": "Palm Shore Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Palm Shore Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Walking",
      "Sunset Viewing",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 76.982404,
      "latitude": 8.38185
    }
  },
  {
    "id": 313,
    "name": "Neelangarai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Neelangarai Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Walking",
      "Swimming",
      "Boating"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 80.261729,
      "latitude": 12.949754
    }
  },
  {
    "id": 314,
    "name": "Elamkunnappuzha Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Elamkunnappuzha Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Sightseeing",
      "Surfing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.212168,
      "latitude": 10.024177
    }
  },
  {
    "id": 315,
    "name": "Mandvi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Mandvi Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Surfing",
      "Swimming",
      "Sunset Viewing",
      "Photography"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 69.330379,
      "latitude": 22.827745
    }
  },
  {
    "id": 316,
    "name": "Jampore Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Jampore Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Sunset Viewing",
      "Swimming",
      "Surfing",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 72.826335,
      "latitude": 20.390506
    }
  },
  {
    "id": 317,
    "name": "Tiruvottiyur Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Tiruvottiyur Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Relaxation",
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 80.308655,
      "latitude": 13.162142
    }
  },
  {
    "id": 318,
    "name": "Cheriyapozhi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Cheriyapozhi Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Relaxation",
      "Swimming",
      "Surfing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.306087,
      "latitude": 9.554127
    }
  },
  {
    "id": 319,
    "name": "Payyoli Meladi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Payyoli Meladi Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Swimming",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 75.608743,
      "latitude": 11.512758
    }
  },
  {
    "id": 320,
    "name": "Ottummal Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Ottummal Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Sunset Viewing",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 75.848983,
      "latitude": 11.052255
    }
  },
  {
    "id": 321,
    "name": "Thanni Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Thanni Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Sightseeing",
      "Walking",
      "Boating"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.62935,
      "latitude": 8.83901
    }
  },
  {
    "id": 322,
    "name": "Aivao Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Aivao Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Photography",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.799523,
      "latitude": 15.460681
    }
  },
  {
    "id": 323,
    "name": "Mundakkal Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Mundakkal Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Sightseeing",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 76.598705,
      "latitude": 8.869168
    }
  },
  {
    "id": 324,
    "name": "Ozhukkuthodu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Ozhukkuthodu Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Surfing",
      "Swimming",
      "Relaxation",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 76.546545,
      "latitude": 8.90464
    }
  },
  {
    "id": 325,
    "name": "Maruthadi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Maruthadi Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Walking",
      "Boating",
      "Sunset Viewing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 76.54178,
      "latitude": 8.91745
    }
  },
  {
    "id": 326,
    "name": "Sakthikulangara Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Sakthikulangara Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Relaxation",
      "Boating",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.539796,
      "latitude": 8.931446
    }
  },
  {
    "id": 327,
    "name": "Monkey Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Monkey Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Swimming",
      "Photography",
      "Relaxation"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.791112,
      "latitude": 15.400291
    }
  },
  {
    "id": 328,
    "name": "Anjanvel Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Anjanvel Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Swimming",
      "Boating",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.159493,
      "latitude": 17.568298
    }
  },
  {
    "id": 329,
    "name": "Nuem Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Nuem Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Sunset Viewing",
      "Walking",
      "Photography",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.935962,
      "latitude": 15.112528
    }
  },
  {
    "id": 330,
    "name": "Bhairavar Temple Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Bhairavar Temple Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Photography",
      "Sunset Viewing",
      "Walking",
      "Boating"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 78.126284,
      "latitude": 8.502656
    }
  },
  {
    "id": 331,
    "name": "Nauxim Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Nauxim Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Boating",
      "Surfing",
      "Swimming"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.843036,
      "latitude": 15.45129
    }
  },
  {
    "id": 332,
    "name": "Chal Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Chal Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Surfing",
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 75.312546,
      "latitude": 11.92328
    }
  },
  {
    "id": 333,
    "name": "Juhu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Juhu Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Walking",
      "Relaxation",
      "Photography",
      "Sunset Viewing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 72.823777,
      "latitude": 19.10424
    }
  },
  {
    "id": 334,
    "name": "Coco Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Coco Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Relaxation",
      "Boating",
      "Surfing",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.789921,
      "latitude": 15.49989
    }
  },
  {
    "id": 335,
    "name": "Yarada Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Yarada Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 83.266152,
      "latitude": 17.654199
    }
  },
  {
    "id": 336,
    "name": "Ferrar Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Ferrar Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Relaxation",
      "Sightseeing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 92.763958,
      "latitude": 11.675095
    }
  },
  {
    "id": 337,
    "name": "New Wandoor Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of New Wandoor Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Photography",
      "Boating",
      "Walking",
      "Relaxation"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 92.608289,
      "latitude": 11.598947
    }
  },
  {
    "id": 338,
    "name": "Balu Dera",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Balu Dera in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Surfing",
      "Relaxation",
      "Swimming"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 92.803303,
      "latitude": 12.132353
    }
  },
  {
    "id": 339,
    "name": "Keluni Beach Picnic Spot",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Keluni Beach Picnic Spot, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Surfing",
      "Boating",
      "Swimming",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 86.228767,
      "latitude": 19.905577
    }
  },
  {
    "id": 340,
    "name": "Morjim Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Morjim Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Walking",
      "Sunset Viewing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.730403,
      "latitude": 15.622014
    }
  },
  {
    "id": 341,
    "name": "Kottapuram Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Kottapuram Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Relaxation",
      "Boating"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 75.998234,
      "latitude": 10.591025
    }
  },
  {
    "id": 342,
    "name": "Murudeshwara Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Murudeshwara Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Photography",
      "Walking",
      "Sunset Viewing",
      "Surfing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 74.486491,
      "latitude": 14.097036
    }
  },
  {
    "id": 343,
    "name": "Rabindranath Tagore Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Rabindranath Tagore Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Walking",
      "Relaxation",
      "Photography",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 74.125527,
      "latitude": 14.816017
    }
  },
  {
    "id": 344,
    "name": "Gomtimata Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Gomtimata Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Sunset Viewing",
      "Boating",
      "Surfing",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 70.883626,
      "latitude": 20.708727
    }
  },
  {
    "id": 345,
    "name": "Kodidhar Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kodidhar Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Sightseeing",
      "Walking",
      "Boating",
      "Swimming"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 70.911373,
      "latitude": 20.701935
    }
  },
  {
    "id": 346,
    "name": "Nagoa Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Nagoa Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 70.917823,
      "latitude": 20.707643
    }
  },
  {
    "id": 347,
    "name": "Lonesome Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Lonesome Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Boating",
      "Walking",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 70.899196,
      "latitude": 20.703164
    }
  },
  {
    "id": 348,
    "name": "Surathkal Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Surathkal Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Sunset Viewing",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 74.791527,
      "latitude": 12.997054
    }
  },
  {
    "id": 349,
    "name": "Kapu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kapu Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Swimming",
      "Walking"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 74.738596,
      "latitude": 13.219889
    }
  },
  {
    "id": 350,
    "name": "Nandivade Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Nandivade Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Sunset Viewing",
      "Swimming",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.202536,
      "latitude": 17.286552
    }
  },
  {
    "id": 351,
    "name": "Ullal Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Ullal Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Photography",
      "Surfing",
      "Walking",
      "Boating"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 74.841427,
      "latitude": 12.810611
    }
  },
  {
    "id": 352,
    "name": "Malgund Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Malgund Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Walking",
      "Surfing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.255285,
      "latitude": 17.180674
    }
  },
  {
    "id": 353,
    "name": "Kalacha Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kalacha Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Photography",
      "Surfing",
      "Relaxation",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.697372,
      "latitude": 15.698067
    }
  },
  {
    "id": 354,
    "name": "Mandrem Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Mandrem Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Swimming",
      "Boating",
      "Photography"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.713021,
      "latitude": 15.660728
    }
  },
  {
    "id": 355,
    "name": "Arambol Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Arambol Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Photography",
      "Sunset Viewing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.705513,
      "latitude": 15.678828
    }
  },
  {
    "id": 356,
    "name": "Chavakkad Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Chavakkad Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Swimming",
      "Sightseeing",
      "Boating"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 76.009254,
      "latitude": 10.569034
    }
  },
  {
    "id": 357,
    "name": "Aksa Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Aksa Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Sightseeing",
      "Photography",
      "Walking",
      "Sunset Viewing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 72.79588,
      "latitude": 19.18284
    }
  },
  {
    "id": 358,
    "name": "Versova Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Versova Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Boating",
      "Sunset Viewing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 72.815592,
      "latitude": 19.127005
    }
  },
  {
    "id": 359,
    "name": "Madh Chowpatty",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Madh Chowpatty is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Walking",
      "Sightseeing",
      "Relaxation"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 72.787716,
      "latitude": 19.150472
    }
  },
  {
    "id": 360,
    "name": "La Plage De PondichéRy",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of La Plage De PondichéRy, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Boating",
      "Surfing",
      "Swimming"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 79.834809,
      "latitude": 11.926673
    }
  },
  {
    "id": 361,
    "name": "Corbyns Cove Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Corbyns Cove Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Surfing",
      "Swimming",
      "Sunset Viewing",
      "Boating"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 92.746912,
      "latitude": 11.642812
    }
  },
  {
    "id": 362,
    "name": "Lighthouse Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Lighthouse Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Boating",
      "Walking",
      "Relaxation"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 76.978155,
      "latitude": 8.385717
    }
  },
  {
    "id": 363,
    "name": "Marjoda Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Marjoda Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Swimming",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.898782,
      "latitude": 15.319641
    }
  },
  {
    "id": 364,
    "name": "Akshi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Akshi Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Walking",
      "Sightseeing",
      "Sunset Viewing",
      "Boating"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 72.88618,
      "latitude": 18.626227
    }
  },
  {
    "id": 365,
    "name": "Nagaon Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Nagaon Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Surfing",
      "Sunset Viewing",
      "Relaxation",
      "Swimming"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 72.904317,
      "latitude": 18.590914
    }
  },
  {
    "id": 366,
    "name": "Revadanda Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Revadanda Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Swimming",
      "Boating",
      "Photography",
      "Relaxation"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 72.917705,
      "latitude": 18.563066
    }
  },
  {
    "id": 367,
    "name": "Marina Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Marina Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Walking",
      "Boating"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 80.283887,
      "latitude": 13.054221
    }
  },
  {
    "id": 368,
    "name": "Serenity Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Serenity Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Photography",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.844582,
      "latitude": 11.970563
    }
  },
  {
    "id": 369,
    "name": "Santhome Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Santhome Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Sightseeing",
      "Relaxation",
      "Photography",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 80.279245,
      "latitude": 13.027293
    }
  },
  {
    "id": 370,
    "name": "Chiwla Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Chiwla Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Swimming",
      "Sightseeing",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.462547,
      "latitude": 16.065412
    }
  },
  {
    "id": 371,
    "name": "KOLAMB BEACH, MALVAN",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "KOLAMB BEACH, MALVAN is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Sunset Viewing",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.464596,
      "latitude": 16.07632
    }
  },
  {
    "id": 372,
    "name": "TALASHIL BEACH",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of TALASHIL BEACH in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Sunset Viewing",
      "Relaxation",
      "Walking",
      "Sightseeing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.454159,
      "latitude": 16.128271
    }
  },
  {
    "id": 373,
    "name": "Apaiwadi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Apaiwadi Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Surfing",
      "Relaxation",
      "Sightseeing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.422539,
      "latitude": 16.233137
    }
  },
  {
    "id": 374,
    "name": "Keundla Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Keundla Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Walking",
      "Photography",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.427842,
      "latitude": 16.209596
    }
  },
  {
    "id": 375,
    "name": "Munage Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Munage Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Walking",
      "Photography",
      "Sightseeing",
      "Swimming"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.427035,
      "latitude": 16.213954
    }
  },
  {
    "id": 376,
    "name": "Dagarewadi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Dagarewadi Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Relaxation",
      "Sightseeing",
      "Walking"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.406165,
      "latitude": 16.293105
    }
  },
  {
    "id": 377,
    "name": "Tambaldegh Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Tambaldegh Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Photography",
      "Walking",
      "Surfing",
      "Swimming"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.409924,
      "latitude": 16.280002
    }
  },
  {
    "id": 378,
    "name": "Wayangani Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Wayangani Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Walking",
      "Sunset Viewing",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.286994,
      "latitude": 16.933203
    }
  },
  {
    "id": 379,
    "name": "Dhamale Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Dhamale Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Boating",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.32331,
      "latitude": 16.552252
    }
  },
  {
    "id": 380,
    "name": "Beach Near Vijaydurg",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Beach Near Vijaydurg, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Sunset Viewing",
      "Boating",
      "Surfing",
      "Swimming"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.319031,
      "latitude": 16.550981
    }
  },
  {
    "id": 381,
    "name": "GIRYE MINI BEACH",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "GIRYE MINI BEACH is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Boating",
      "Swimming",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.323793,
      "latitude": 16.51434
    }
  },
  {
    "id": 382,
    "name": "KUNKESHWAR BEACH",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "KUNKESHWAR BEACH is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Walking",
      "Sunset Viewing",
      "Photography",
      "Boating"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.395516,
      "latitude": 16.323633
    }
  },
  {
    "id": 383,
    "name": "Murud Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Murud Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Sightseeing",
      "Photography",
      "Swimming"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 72.955437,
      "latitude": 18.326317
    }
  },
  {
    "id": 384,
    "name": "Auroville Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Auroville Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Relaxation",
      "Photography",
      "Swimming"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 79.84877,
      "latitude": 11.98495
    }
  },
  {
    "id": 385,
    "name": "Dhareshwar Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Dhareshwar Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Sunset Viewing",
      "Swimming",
      "Surfing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 74.402173,
      "latitude": 14.384815
    }
  },
  {
    "id": 386,
    "name": "Kashid Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Kashid Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Swimming",
      "Sightseeing",
      "Surfing",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 72.903102,
      "latitude": 18.445949
    }
  },
  {
    "id": 387,
    "name": "Kanam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kanam Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Sightseeing",
      "Surfing",
      "Boating",
      "Swimming"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 75.3933,
      "latitude": 11.848058
    }
  },
  {
    "id": 388,
    "name": "Mapilla Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Mapilla Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Swimming",
      "Sunset Viewing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 75.37246,
      "latitude": 11.8558
    }
  },
  {
    "id": 389,
    "name": "Muzhappilangad Drive-In Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Muzhappilangad Drive-In Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Walking",
      "Photography",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 75.44127,
      "latitude": 11.796953
    }
  },
  {
    "id": 390,
    "name": "Dharmadam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Dharmadam Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Walking",
      "Surfing",
      "Boating",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 75.454435,
      "latitude": 11.775425
    }
  },
  {
    "id": 391,
    "name": "Payyambalam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Payyambalam Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Walking",
      "Sightseeing",
      "Relaxation"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 75.346058,
      "latitude": 11.878355
    }
  },
  {
    "id": 392,
    "name": "Adikadalayi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Adikadalayi Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Swimming",
      "Photography",
      "Walking"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 75.395628,
      "latitude": 11.845015
    }
  },
  {
    "id": 393,
    "name": "Panambur Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Panambur Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Surfing",
      "Swimming"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 74.804265,
      "latitude": 12.936552
    }
  },
  {
    "id": 394,
    "name": "Chithrapura Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Chithrapura Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Sightseeing",
      "Relaxation",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 74.801194,
      "latitude": 12.951459
    }
  },
  {
    "id": 395,
    "name": "Silver Beach, Devanampattanam",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Silver Beach, Devanampattanam, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.786295,
      "latitude": 11.736853
    }
  },
  {
    "id": 396,
    "name": "Cola Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Cola Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Relaxation",
      "Sightseeing",
      "Swimming"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.970195,
      "latitude": 15.059093
    }
  },
  {
    "id": 397,
    "name": "Talpona Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Talpona Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Photography",
      "Surfing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 74.041717,
      "latitude": 14.978556
    }
  },
  {
    "id": 398,
    "name": "Chota Cola Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Chota Cola Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.967219,
      "latitude": 15.065513
    }
  },
  {
    "id": 399,
    "name": "Baina Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Baina Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Swimming",
      "Relaxation",
      "Sunset Viewing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.806884,
      "latitude": 15.388156
    }
  },
  {
    "id": 400,
    "name": "Galgibaga Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Galgibaga Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Photography",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 74.046885,
      "latitude": 14.965503
    }
  },
  {
    "id": 401,
    "name": "Vadarevu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Vadarevu Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Walking",
      "Photography",
      "Sightseeing",
      "Relaxation"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 80.412838,
      "latitude": 15.794047
    }
  },
  {
    "id": 402,
    "name": "Cherai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Cherai Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Relaxation",
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 76.177727,
      "latitude": 10.143346
    }
  },
  {
    "id": 403,
    "name": "Marbela Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Marbela Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Boating",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.720776,
      "latitude": 15.636481
    }
  },
  {
    "id": 404,
    "name": "Belekan Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Belekan Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Photography",
      "Swimming",
      "Boating",
      "Walking"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 74.34626,
      "latitude": 14.52083
    }
  },
  {
    "id": 405,
    "name": "Paramankeni",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Paramankeni in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Surfing",
      "Sunset Viewing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 80.078674,
      "latitude": 12.362568
    }
  },
  {
    "id": 406,
    "name": "Chandrabhaga Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Chandrabhaga Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Relaxation",
      "Photography",
      "Walking"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 86.112238,
      "latitude": 19.865392
    }
  },
  {
    "id": 407,
    "name": "Delta Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Delta Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Boating",
      "Relaxation"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 74.693889,
      "latitude": 13.446538
    }
  },
  {
    "id": 408,
    "name": "Ariyaman Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Ariyaman Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Relaxation",
      "Surfing",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 79.089236,
      "latitude": 9.293481
    }
  },
  {
    "id": 409,
    "name": "Bambolim Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Bambolim Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Sunset Viewing",
      "Surfing",
      "Relaxation"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.85191,
      "latitude": 15.449533
    }
  },
  {
    "id": 410,
    "name": "Siridao Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Siridao Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Sightseeing",
      "Sunset Viewing",
      "Walking",
      "Boating"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.860531,
      "latitude": 15.438251
    }
  },
  {
    "id": 411,
    "name": "Hansa Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Hansa Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Surfing",
      "Swimming",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.81337,
      "latitude": 15.376247
    }
  },
  {
    "id": 412,
    "name": "Canaguinim Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Canaguinim Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Walking",
      "Relaxation",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.940357,
      "latitude": 15.12722
    }
  },
  {
    "id": 413,
    "name": "Little Canaguinim Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Little Canaguinim Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Boating",
      "Photography",
      "Surfing",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.940613,
      "latitude": 15.119206
    }
  },
  {
    "id": 414,
    "name": "Cabo De Rama Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Cabo De Rama Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Walking",
      "Photography",
      "Relaxation",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.925188,
      "latitude": 15.104504
    }
  },
  {
    "id": 415,
    "name": "Kakolem Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Kakolem Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Walking",
      "Surfing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.954703,
      "latitude": 15.073249
    }
  },
  {
    "id": 416,
    "name": "Parappalli Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Parappalli Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Boating",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 75.67694,
      "latitude": 11.45018
    }
  },
  {
    "id": 417,
    "name": "Sunset Point",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Sunset Point in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Relaxation",
      "Boating",
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 70.976159,
      "latitude": 20.703862
    }
  },
  {
    "id": 418,
    "name": "Jallandhar Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Jallandhar Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 70.987333,
      "latitude": 20.710084
    }
  },
  {
    "id": 419,
    "name": "Caranzalem Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Caranzalem Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Walking",
      "Sunset Viewing",
      "Boating"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.802941,
      "latitude": 15.463769
    }
  },
  {
    "id": 420,
    "name": "Govind Nagar Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Govind Nagar Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Sunset Viewing",
      "Relaxation",
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 93.002358,
      "latitude": 12.029355
    }
  },
  {
    "id": 421,
    "name": "Gosvami Ghat",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Gosvami Ghat offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Swimming",
      "Sightseeing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 88.385393,
      "latitude": 23.420772
    }
  },
  {
    "id": 422,
    "name": "Prabhupad Ghat",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Prabhupad Ghat is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Walking",
      "Sightseeing",
      "Relaxation",
      "Sunset Viewing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 88.385836,
      "latitude": 23.422064
    }
  },
  {
    "id": 423,
    "name": "Thengapattnam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Thengapattnam Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Sunset Viewing",
      "Swimming",
      "Sightseeing",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 77.182014,
      "latitude": 8.223219
    }
  },
  {
    "id": 424,
    "name": "Ashok Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Ashok Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 76.972897,
      "latitude": 8.39699
    }
  },
  {
    "id": 425,
    "name": "Kasarkod Eco Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kasarkod Eco Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Boating",
      "Surfing",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 74.432085,
      "latitude": 14.261668
    }
  },
  {
    "id": 426,
    "name": "Thirumullavaram Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Thirumullavaram Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Photography",
      "Sightseeing",
      "Relaxation"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.553576,
      "latitude": 8.8948
    }
  },
  {
    "id": 427,
    "name": "Azheekal Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Azheekal Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Swimming",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 76.463978,
      "latitude": 9.132586
    }
  },
  {
    "id": 428,
    "name": "Kozhikode Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kozhikode Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Walking",
      "Relaxation"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 75.768625,
      "latitude": 11.258305
    }
  },
  {
    "id": 429,
    "name": "Konad Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Konad Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Relaxation",
      "Surfing",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 75.762688,
      "latitude": 11.276571
    }
  },
  {
    "id": 430,
    "name": "Tharangambadi - Danish Fort Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Tharangambadi - Danish Fort Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Photography",
      "Boating"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.855541,
      "latitude": 11.020944
    }
  },
  {
    "id": 431,
    "name": "Neravy Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Neravy Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Sunset Viewing",
      "Boating",
      "Surfing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 79.852571,
      "latitude": 10.902094
    }
  },
  {
    "id": 432,
    "name": "Chowpati",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Chowpati offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Relaxation",
      "Swimming",
      "Sightseeing",
      "Surfing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 69.609202,
      "latitude": 21.630568
    }
  },
  {
    "id": 433,
    "name": "Thottada Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Thottada Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Walking",
      "Sunset Viewing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 75.40541,
      "latitude": 11.836631
    }
  },
  {
    "id": 434,
    "name": "Madban Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Madban Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Relaxation",
      "Surfing",
      "Swimming"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.34278,
      "latitude": 16.57853
    }
  },
  {
    "id": 435,
    "name": "New Digha",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of New Digha, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Boating",
      "Swimming",
      "Walking",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 87.506893,
      "latitude": 21.617698
    }
  },
  {
    "id": 436,
    "name": "Arakkal Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Arakkal Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Sightseeing",
      "Boating"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 75.560558,
      "latitude": 11.642489
    }
  },
  {
    "id": 437,
    "name": "Neem Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Neem Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Sunset Viewing",
      "Boating"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 78.331866,
      "latitude": 30.133474
    }
  },
  {
    "id": 438,
    "name": "Old Digha",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Old Digha in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 87.524049,
      "latitude": 21.622166
    }
  },
  {
    "id": 439,
    "name": "Digha Mohona",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Digha Mohona is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Relaxation",
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 87.540481,
      "latitude": 21.627439
    }
  },
  {
    "id": 440,
    "name": "Tannirbhavi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Tannirbhavi Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Swimming",
      "Photography",
      "Relaxation"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 74.809875,
      "latitude": 12.908709
    }
  },
  {
    "id": 441,
    "name": "Ponnani Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Ponnani Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Swimming",
      "Photography"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 75.913909,
      "latitude": 10.782652
    }
  },
  {
    "id": 442,
    "name": "Girgaum Chowpatty Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Girgaum Chowpatty Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Sunset Viewing",
      "Boating",
      "Surfing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 72.81181,
      "latitude": 18.954738
    }
  },
  {
    "id": 443,
    "name": "Honey Beach Honnebail",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Honey Beach Honnebail offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Walking",
      "Boating"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 74.279152,
      "latitude": 14.616497
    }
  },
  {
    "id": 444,
    "name": "Lagoon Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Lagoon Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Photography",
      "Swimming",
      "Surfing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 72.201855,
      "latitude": 10.878138
    }
  },
  {
    "id": 445,
    "name": "Sport'S Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Sport'S Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Sightseeing",
      "Relaxation",
      "Photography",
      "Boating"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 72.180956,
      "latitude": 10.833852
    }
  },
  {
    "id": 446,
    "name": "Nadukuppam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Nadukuppam Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Swimming",
      "Sunset Viewing",
      "Sightseeing",
      "Photography"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 79.843859,
      "latitude": 11.968853
    }
  },
  {
    "id": 447,
    "name": "Uppada Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Uppada Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Boating",
      "Relaxation",
      "Surfing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 82.343161,
      "latitude": 17.083276
    }
  },
  {
    "id": 448,
    "name": "Kotha Patnam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kotha Patnam Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Surfing",
      "Swimming",
      "Boating",
      "Sightseeing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 80.166079,
      "latitude": 15.422881
    }
  },
  {
    "id": 449,
    "name": "Shankhumugham Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Shankhumugham Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Sightseeing",
      "Swimming",
      "Relaxation",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.908893,
      "latitude": 8.482234
    }
  },
  {
    "id": 450,
    "name": "Candolim Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Candolim Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Walking",
      "Sunset Viewing",
      "Swimming"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.763275,
      "latitude": 15.516413
    }
  },
  {
    "id": 451,
    "name": "Benaulim Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Benaulim Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Boating",
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.920353,
      "latitude": 15.252271
    }
  },
  {
    "id": 452,
    "name": "Cavelossim Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Cavelossim Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Walking",
      "Photography",
      "Surfing",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.942441,
      "latitude": 15.169116
    }
  },
  {
    "id": 453,
    "name": "Tarkarli Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Tarkarli Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Relaxation",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.489549,
      "latitude": 16.003944
    }
  },
  {
    "id": 454,
    "name": "Polem Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Polem Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Relaxation",
      "Walking",
      "Surfing",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 74.081763,
      "latitude": 14.908317
    }
  },
  {
    "id": 455,
    "name": "Ramanagindi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Ramanagindi Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Boating",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 74.405407,
      "latitude": 14.36324
    }
  },
  {
    "id": 456,
    "name": "Heaven Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Heaven Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Sunset Viewing",
      "Surfing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 74.358826,
      "latitude": 14.511298
    }
  },
  {
    "id": 457,
    "name": "Hussain Bele",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Hussain Bele in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Relaxation",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 74.355224,
      "latitude": 14.508107
    }
  },
  {
    "id": 458,
    "name": "Alvekodi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Alvekodi Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Surfing",
      "Boating",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 74.39594,
      "latitude": 14.408097
    }
  },
  {
    "id": 459,
    "name": "Vannalli Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Vannalli Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Surfing",
      "Swimming",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 74.384341,
      "latitude": 14.426574
    }
  },
  {
    "id": 460,
    "name": "Kagala Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kagala Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Boating",
      "Surfing",
      "Swimming",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 74.363615,
      "latitude": 14.490921
    }
  },
  {
    "id": 461,
    "name": "Gudeangadi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Gudeangadi Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Sightseeing",
      "Swimming",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 74.372791,
      "latitude": 14.468628
    }
  },
  {
    "id": 462,
    "name": "Mangodlu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Mangodlu Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Relaxation",
      "Boating"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 74.383583,
      "latitude": 14.432828
    }
  },
  {
    "id": 463,
    "name": "Belambar Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Belambar Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Swimming",
      "Surfing",
      "Relaxation"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 74.284589,
      "latitude": 14.639318
    }
  },
  {
    "id": 464,
    "name": "Ranpar Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Ranpar Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Sunset Viewing",
      "Walking",
      "Surfing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.298364,
      "latitude": 16.895205
    }
  },
  {
    "id": 465,
    "name": "Aare Ware Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Aare Ware Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Walking",
      "Relaxation",
      "Photography",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.286375,
      "latitude": 17.059732
    }
  },
  {
    "id": 466,
    "name": "Secret Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Secret Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Sunset Viewing",
      "Walking",
      "Relaxation",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 74.354507,
      "latitude": 14.505696
    }
  },
  {
    "id": 467,
    "name": "Dias Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Dias Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Relaxation",
      "Walking",
      "Photography",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.801428,
      "latitude": 15.453481
    }
  },
  {
    "id": 468,
    "name": "Butterfly Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Butterfly Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Swimming",
      "Sightseeing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 74.001693,
      "latitude": 15.019495
    }
  },
  {
    "id": 469,
    "name": "Honeymoon Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Honeymoon Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.996487,
      "latitude": 15.021667
    }
  },
  {
    "id": 470,
    "name": "Palappetty Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Palappetty Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Sightseeing",
      "Swimming",
      "Photography",
      "Walking"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 75.948607,
      "latitude": 10.70527
    }
  },
  {
    "id": 471,
    "name": "Cave Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Cave Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Surfing",
      "Sunset Viewing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 74.358662,
      "latitude": 14.514129
    }
  },
  {
    "id": 472,
    "name": "Mandarmani",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Mandarmani offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Boating",
      "Walking"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 87.735289,
      "latitude": 21.67649
    }
  },
  {
    "id": 473,
    "name": "Bogmalo Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Bogmalo Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Sightseeing",
      "Photography",
      "Sunset Viewing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.833187,
      "latitude": 15.369895
    }
  },
  {
    "id": 474,
    "name": "Koyilandi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Koyilandi Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Boating",
      "Photography",
      "Walking",
      "Surfing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 75.680478,
      "latitude": 11.450212
    }
  },
  {
    "id": 475,
    "name": "Apsara Konda Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Apsara Konda Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Boating",
      "Surfing",
      "Swimming",
      "Sightseeing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 74.442003,
      "latitude": 14.231435
    }
  },
  {
    "id": 476,
    "name": "Kumta Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kumta Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Walking",
      "Relaxation"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 74.390847,
      "latitude": 14.418601
    }
  },
  {
    "id": 477,
    "name": "Mahé Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Mahé Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 75.532306,
      "latitude": 11.699496
    }
  },
  {
    "id": 478,
    "name": "New Thannirbhavi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "New Thannirbhavi Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Swimming",
      "Photography",
      "Surfing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 74.815215,
      "latitude": 12.885403
    }
  },
  {
    "id": 479,
    "name": "Punnapra Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Punnapra Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Surfing",
      "Swimming",
      "Sunset Viewing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 76.329791,
      "latitude": 9.443757
    }
  },
  {
    "id": 480,
    "name": "Azhimala Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Azhimala Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Swimming",
      "Sightseeing",
      "Relaxation"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 77.020516,
      "latitude": 8.351751
    }
  },
  {
    "id": 481,
    "name": "Sasihitlu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Sasihitlu Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Walking",
      "Surfing",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 74.778075,
      "latitude": 13.063273
    }
  },
  {
    "id": 482,
    "name": "Palapetty Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Palapetty Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Walking",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 76.105016,
      "latitude": 10.361804
    }
  },
  {
    "id": 483,
    "name": "Snehatheram",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Snehatheram is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Walking",
      "Photography",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 76.077112,
      "latitude": 10.432017
    }
  },
  {
    "id": 484,
    "name": "Manori Aum Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Manori Aum Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Walking",
      "Sunset Viewing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 72.78386,
      "latitude": 19.204605
    }
  },
  {
    "id": 485,
    "name": "Kadle Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Kadle Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Photography",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 74.38162,
      "latitude": 14.44293
    }
  },
  {
    "id": 486,
    "name": "Holanagadde Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Holanagadde Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Walking",
      "Photography",
      "Relaxation",
      "Boating"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 74.378724,
      "latitude": 14.451902
    }
  },
  {
    "id": 487,
    "name": "Thoothukudi Harbour Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Thoothukudi Harbour Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Sightseeing",
      "Photography",
      "Surfing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 78.171107,
      "latitude": 8.744674
    }
  },
  {
    "id": 488,
    "name": "Karaikal Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Karaikal Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Walking",
      "Sunset Viewing",
      "Photography",
      "Relaxation"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 79.85303,
      "latitude": 10.916902
    }
  },
  {
    "id": 489,
    "name": "Aravali Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Aravali Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Photography",
      "Relaxation",
      "Surfing",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.659207,
      "latitude": 15.775438
    }
  },
  {
    "id": 490,
    "name": "Mochemad Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Mochemad Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Walking",
      "Boating"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.652369,
      "latitude": 15.797112
    }
  },
  {
    "id": 491,
    "name": "Mahim Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Mahim Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Photography",
      "Relaxation"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 72.838176,
      "latitude": 19.043983
    }
  },
  {
    "id": 492,
    "name": "Bhatye Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Bhatye Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Boating",
      "Surfing",
      "Walking",
      "Sunset Viewing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.294136,
      "latitude": 16.97584
    }
  },
  {
    "id": 493,
    "name": "Amanakkanvilai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Amanakkanvilai Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Surfing",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 77.562272,
      "latitude": 8.122626
    }
  },
  {
    "id": 494,
    "name": "Vattakkottai Fort Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Vattakkottai Fort Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Boating",
      "Walking",
      "Photography",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 77.56467,
      "latitude": 8.124648
    }
  },
  {
    "id": 495,
    "name": "Vattakottai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Vattakottai Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Walking",
      "Photography",
      "Sightseeing",
      "Relaxation"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 77.566662,
      "latitude": 8.126765
    }
  },
  {
    "id": 496,
    "name": "Kombuthurai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kombuthurai Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Swimming",
      "Surfing",
      "Boating"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 78.137769,
      "latitude": 8.58821
    }
  },
  {
    "id": 497,
    "name": "Kayalpattinam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Kayalpattinam Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 78.133393,
      "latitude": 8.564107
    }
  },
  {
    "id": 498,
    "name": "Virapandian Patanam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Virapandian Patanam Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Relaxation",
      "Sightseeing",
      "Sunset Viewing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 78.124668,
      "latitude": 8.519028
    }
  },
  {
    "id": 499,
    "name": "Thoomaiyarpuram Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Thoomaiyarpuram Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Photography",
      "Relaxation",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 77.761401,
      "latitude": 8.190309
    }
  },
  {
    "id": 500,
    "name": "Pozhiyoor Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Pozhiyoor Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Sunset Viewing",
      "Boating"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 77.08484,
      "latitude": 8.302084
    }
  },
  {
    "id": 501,
    "name": "Ganpatipule Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Ganpatipule Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Sightseeing",
      "Swimming",
      "Surfing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.265092,
      "latitude": 17.148387
    }
  },
  {
    "id": 502,
    "name": "Carter Road Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Carter Road Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Walking",
      "Relaxation",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 72.822548,
      "latitude": 19.069087
    }
  },
  {
    "id": 503,
    "name": "Valmiki Nagar Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Valmiki Nagar Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Relaxation",
      "Sunset Viewing",
      "Boating",
      "Sightseeing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 80.267662,
      "latitude": 12.979584
    }
  },
  {
    "id": 504,
    "name": "Somnath Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Somnath Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Boating",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 70.403449,
      "latitude": 20.885006
    }
  },
  {
    "id": 505,
    "name": "Rushikonda Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Rushikonda Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Relaxation",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 83.385486,
      "latitude": 17.781002
    }
  },
  {
    "id": 506,
    "name": "Cuddalore Old Town Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Cuddalore Old Town Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Boating",
      "Walking",
      "Surfing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.78087,
      "latitude": 11.711825
    }
  },
  {
    "id": 507,
    "name": "Sunset View Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Sunset View Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Relaxation",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.779166,
      "latitude": 11.701703
    }
  },
  {
    "id": 508,
    "name": "Talanguda Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Talanguda Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Boating",
      "Photography",
      "Walking",
      "Relaxation"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 79.794232,
      "latitude": 11.770847
    }
  },
  {
    "id": 509,
    "name": "Paradip Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Paradip Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Surfing",
      "Swimming",
      "Boating",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 86.663927,
      "latitude": 20.254241
    }
  },
  {
    "id": 510,
    "name": "Saint Andrews Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Saint Andrews Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Sightseeing",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.845363,
      "latitude": 8.559762
    }
  },
  {
    "id": 511,
    "name": "Thottappally Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Thottappally Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Walking",
      "Boating",
      "Swimming",
      "Sightseeing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 76.379807,
      "latitude": 9.316177
    }
  },
  {
    "id": 512,
    "name": "Kanwathirtha Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Kanwathirtha Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Boating",
      "Surfing",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 74.870542,
      "latitude": 12.742724
    }
  },
  {
    "id": 513,
    "name": "Vengurla Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Vengurla Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Surfing",
      "Swimming",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.629869,
      "latitude": 15.842158
    }
  },
  {
    "id": 514,
    "name": "Kondura Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kondura Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Swimming",
      "Boating",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.599201,
      "latitude": 15.889696
    }
  },
  {
    "id": 515,
    "name": "Ubhdanda Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Ubhdanda Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Relaxation",
      "Walking",
      "Boating",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.60551,
      "latitude": 15.876946
    }
  },
  {
    "id": 516,
    "name": "Kalavi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kalavi Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Swimming",
      "Sightseeing",
      "Sunset Viewing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.588576,
      "latitude": 15.907946
    }
  },
  {
    "id": 517,
    "name": "Khavane Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Khavane Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Relaxation",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.566617,
      "latitude": 15.918921
    }
  },
  {
    "id": 518,
    "name": "MITH MUMBAREEY BEACH",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of MITH MUMBAREEY BEACH, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Boating",
      "Sunset Viewing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.388043,
      "latitude": 16.353291
    }
  },
  {
    "id": 519,
    "name": "KOHL BEACH",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "KOHL BEACH is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Boating",
      "Relaxation",
      "Surfing",
      "Sunset Viewing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.37708,
      "latitude": 16.362504
    }
  },
  {
    "id": 520,
    "name": "TARUMUMBARI BEACH",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "TARUMUMBARI BEACH is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Sunset Viewing",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.38192,
      "latitude": 16.360993
    }
  },
  {
    "id": 521,
    "name": "Devgarh Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Devgarh Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Walking",
      "Boating",
      "Sightseeing",
      "Swimming"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.37152,
      "latitude": 16.373607
    }
  },
  {
    "id": 522,
    "name": "PHANSE BEACH",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "PHANSE BEACH offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Swimming",
      "Sunset Viewing",
      "Sightseeing",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.358115,
      "latitude": 16.435582
    }
  },
  {
    "id": 523,
    "name": "PADAVANE BEACH",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "PADAVANE BEACH is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Swimming",
      "Sightseeing",
      "Boating",
      "Surfing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.365232,
      "latitude": 16.412499
    }
  },
  {
    "id": 524,
    "name": "SURUCHI BEACH",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of SURUCHI BEACH, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Photography",
      "Relaxation"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.341522,
      "latitude": 16.476237
    }
  },
  {
    "id": 525,
    "name": "JAITAPUR AND KUVESHI BEACH",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of JAITAPUR AND KUVESHI BEACH in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Sunset Viewing",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.351447,
      "latitude": 16.614412
    }
  },
  {
    "id": 526,
    "name": "BCH NEAR AMBOLGAD",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "BCH NEAR AMBOLGAD offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Walking",
      "Photography",
      "Boating"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.33677,
      "latitude": 16.638344
    }
  },
  {
    "id": 527,
    "name": "VAITHAY BEACH",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of VAITHAY BEACH in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Boating",
      "Photography",
      "Walking",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.32851,
      "latitude": 16.688833
    }
  },
  {
    "id": 528,
    "name": "GAVKHADI BEACH",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of GAVKHADI BEACH in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Relaxation",
      "Walking"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.316566,
      "latitude": 16.801751
    }
  },
  {
    "id": 529,
    "name": "Be",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Be offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Sunset Viewing",
      "Relaxation",
      "Walking",
      "Surfing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.485428,
      "latitude": 16.027074
    }
  },
  {
    "id": 530,
    "name": "Marari Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Marari Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Relaxation",
      "Photography",
      "Walking"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 76.297923,
      "latitude": 9.603548
    }
  },
  {
    "id": 531,
    "name": "Zanzavat Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Zanzavat Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Walking",
      "Relaxation",
      "Boating"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.345033,
      "latitude": 16.573174
    }
  },
  {
    "id": 532,
    "name": "Parappanangadi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Parappanangadi Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Walking",
      "Swimming",
      "Photography",
      "Surfing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 75.848183,
      "latitude": 11.055941
    }
  },
  {
    "id": 533,
    "name": "Saamiyaar Pettai Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Saamiyaar Pettai Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Sightseeing",
      "Swimming",
      "Boating",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 79.759878,
      "latitude": 11.549946
    }
  },
  {
    "id": 534,
    "name": "Shankarpur",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Shankarpur offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Walking",
      "Swimming",
      "Surfing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 87.561525,
      "latitude": 21.635463
    }
  },
  {
    "id": 535,
    "name": "Tajpur",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Tajpur is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 87.625972,
      "latitude": 21.64749
    }
  },
  {
    "id": 536,
    "name": "Yekuvuru Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Yekuvuru Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Boating",
      "Surfing",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 84.582233,
      "latitude": 18.857797
    }
  },
  {
    "id": 537,
    "name": "Malpe Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Malpe Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Walking",
      "Boating"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 74.697717,
      "latitude": 13.361249
    }
  },
  {
    "id": 538,
    "name": "Ramakrishna Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Ramakrishna Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Swimming",
      "Sunset Viewing",
      "Sightseeing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 83.319435,
      "latitude": 17.711361
    }
  },
  {
    "id": 539,
    "name": "Lalaji Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Lalaji Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Relaxation",
      "Boating",
      "Surfing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 92.944601,
      "latitude": 12.403658
    }
  },
  {
    "id": 540,
    "name": "Lakshmanpur Beach 1",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Lakshmanpur Beach 1, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Sightseeing",
      "Relaxation"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 93.013066,
      "latitude": 11.84856
    }
  },
  {
    "id": 541,
    "name": "Bharatpur Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Bharatpur Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Sunset Viewing",
      "Swimming",
      "Walking"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 93.031975,
      "latitude": 11.837063
    }
  },
  {
    "id": 542,
    "name": "Hoode Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Hoode Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Relaxation",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 74.697077,
      "latitude": 13.407628
    }
  },
  {
    "id": 543,
    "name": "Kuzhupilly Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Kuzhupilly Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Boating",
      "Surfing",
      "Relaxation",
      "Walking"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 76.18729,
      "latitude": 10.109581
    }
  },
  {
    "id": 544,
    "name": "Munambam Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Munambam Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Boating",
      "Swimming",
      "Sunset Viewing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 76.165765,
      "latitude": 10.176257
    }
  },
  {
    "id": 545,
    "name": "Puthuvype Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Puthuvype Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Walking",
      "Boating",
      "Photography"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 76.218406,
      "latitude": 9.99868
    }
  },
  {
    "id": 546,
    "name": "Kameswaram Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kameswaram Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Photography",
      "Walking"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 79.854504,
      "latitude": 10.623212
    }
  },
  {
    "id": 547,
    "name": "Jodugulla Palem Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Jodugulla Palem Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Photography",
      "Swimming",
      "Boating"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 83.350523,
      "latitude": 17.751033
    }
  },
  {
    "id": 548,
    "name": "Kakinada Beach Park",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Kakinada Beach Park, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Sunset Viewing",
      "Walking",
      "Relaxation",
      "Boating"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 82.292153,
      "latitude": 17.021046
    }
  },
  {
    "id": 549,
    "name": "Sitapur Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Sitapur Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Sunset Viewing",
      "Boating",
      "Surfing",
      "Relaxation"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 93.058954,
      "latitude": 11.817675
    }
  },
  {
    "id": 550,
    "name": "Nazareth Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Nazareth Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Photography",
      "Surfing",
      "Relaxation"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.241244,
      "latitude": 9.945779
    }
  },
  {
    "id": 551,
    "name": "Kavilpuzha Mini Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Kavilpuzha Mini Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Relaxation",
      "Surfing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 76.615413,
      "latitude": 9.684393
    }
  },
  {
    "id": 552,
    "name": "Shivrajpur Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Shivrajpur Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Swimming",
      "Surfing",
      "Boating",
      "Sunset Viewing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 68.957283,
      "latitude": 22.345843
    }
  },
  {
    "id": 553,
    "name": "Bandwadi Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Bandwadi Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Sightseeing",
      "Sunset Viewing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.341215,
      "latitude": 16.627733
    }
  },
  {
    "id": 554,
    "name": "Valapad Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Valapad Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Sightseeing",
      "Sunset Viewing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.08981,
      "latitude": 10.401048
    }
  },
  {
    "id": 555,
    "name": "Vadanapilly Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Vadanapilly Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Relaxation",
      "Walking",
      "Boating",
      "Photography"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.065142,
      "latitude": 10.459535
    }
  },
  {
    "id": 556,
    "name": "Xandrem Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Xandrem Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Sunset Viewing",
      "Boating",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 74.045994,
      "latitude": 14.938189
    }
  },
  {
    "id": 557,
    "name": "Grandmother'S Hole Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Grandmother'S Hole Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Swimming",
      "Relaxation",
      "Boating",
      "Surfing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.786487,
      "latitude": 15.40602
    }
  },
  {
    "id": 558,
    "name": "Kavalipuzha Mini Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Kavalipuzha Mini Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.2,
    "activities": [
      "Walking",
      "Surfing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 76.624583,
      "latitude": 9.682172
    }
  },
  {
    "id": 559,
    "name": "Gahirmatha Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Gahirmatha Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Walking",
      "Sunset Viewing",
      "Photography",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 86.940923,
      "latitude": 20.642201
    }
  },
  {
    "id": 560,
    "name": "Ramnagar Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Ramnagar Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Sunset Viewing",
      "Swimming",
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 93.042548,
      "latitude": 11.816396
    }
  },
  {
    "id": 561,
    "name": "Lakshmanpur Beach 3",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Lakshmanpur Beach 3 is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Relaxation",
      "Sightseeing",
      "Sunset Viewing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 93.029347,
      "latitude": 11.826577
    }
  },
  {
    "id": 562,
    "name": "Lakshmanpur Beach 2",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Lakshmanpur Beach 2 offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Sunset Viewing",
      "Swimming",
      "Sightseeing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 93.01542,
      "latitude": 11.829722
    }
  },
  {
    "id": 563,
    "name": "Vellankanni Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Vellankanni Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Boating",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 79.853293,
      "latitude": 10.681463
    }
  },
  {
    "id": 564,
    "name": "Edakad Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Edakad Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Sightseeing",
      "Walking",
      "Boating"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 75.416344,
      "latitude": 11.823512
    }
  },
  {
    "id": 565,
    "name": "Miramar Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Miramar Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Walking",
      "Sunset Viewing"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.80644,
      "latitude": 15.475873
    }
  },
  {
    "id": 566,
    "name": "Marivel Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Marivel Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Walking",
      "Relaxation",
      "Sunset Viewing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.797893,
      "latitude": 15.455805
    }
  },
  {
    "id": 567,
    "name": "Hawaii Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Hawaii Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4,
    "activities": [
      "Relaxation",
      "Walking",
      "Photography",
      "Sunset Viewing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.805625,
      "latitude": 15.454835
    }
  },
  {
    "id": 568,
    "name": "Vanguinim Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Vanguinim Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.9,
    "activities": [
      "Walking",
      "Sunset Viewing",
      "Relaxation"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.814447,
      "latitude": 15.45514
    }
  },
  {
    "id": 569,
    "name": "Odxel Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Odxel Beach is a coastal spot in India, ideal for enjoying the sea, photography and a relaxing beach experience.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.1,
    "activities": [
      "Relaxation",
      "Sightseeing",
      "Swimming"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.832823,
      "latitude": 15.452489
    }
  },
  {
    "id": 570,
    "name": "Cacra Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Cacra Beach is a beautiful coastal destination in India, known for its scenic shoreline and relaxing atmosphere.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.7,
    "activities": [
      "Relaxation",
      "Walking"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 73.837496,
      "latitude": 15.450935
    }
  },
  {
    "id": 571,
    "name": "Odxel",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Odxel, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Relaxation",
      "Boating",
      "Surfing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.830075,
      "latitude": 15.453689
    }
  },
  {
    "id": 572,
    "name": "Ozran Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Ozran Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.6,
    "activities": [
      "Swimming",
      "Sightseeing"
    ],
    "safetyLevel": "Safe",
    "coordinates": {
      "longitude": 73.734264,
      "latitude": 15.59363
    }
  },
  {
    "id": 573,
    "name": "Small Vagator Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Small Vagator Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.4,
    "activities": [
      "Sunset Viewing",
      "Walking"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.733653,
      "latitude": 15.597368
    }
  },
  {
    "id": 574,
    "name": "Big Vagator Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Discover the natural beauty of Big Vagator Beach, a coastal destination in India, offering peaceful surroundings and beautiful sea views.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.5,
    "activities": [
      "Relaxation",
      "Walking",
      "Photography"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 73.733566,
      "latitude": 15.602595
    }
  },
  {
    "id": 575,
    "name": "Valappu Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Valappu Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Boating",
      "Relaxation",
      "Walking"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 76.216104,
      "latitude": 10.00836
    }
  },
  {
    "id": 576,
    "name": "Danda Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Enjoy the scenic coastline of Danda Beach in India, with opportunities for sightseeing, photography and outdoor activities.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.8,
    "activities": [
      "Boating",
      "Walking",
      "Photography",
      "Sunset Viewing"
    ],
    "safetyLevel": "Moderate",
    "coordinates": {
      "longitude": 72.824801,
      "latitude": 19.081495
    }
  },
  {
    "id": 577,
    "name": "Vypeen Beach",
    "location": "India",
    "state": "India",
    "country": "India",
    "description": "Vypeen Beach offers a pleasant coastal escape in India, making it a great destination for visitors looking to enjoy the beach.",
    "image": "/beaches/default_beach.webp",
    "rating": 4.3,
    "activities": [
      "Photography",
      "Walking",
      "Relaxation"
    ],
    "safetyLevel": "Very Safe",
    "coordinates": {
      "longitude": 76.24065,
      "latitude": 9.972737
    }
  }
];

export default beaches;
