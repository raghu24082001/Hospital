const hospitals = [
  {
    id: 1,
    name: "Apollo Hospitals",
    image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=600&q=80",
    location: "Chennai",
    phone: "+91 44 2829 0200",
    treatments: ["emergency care", "cardiac surgery", "neurology", "oncology", "orthopedics"],
    insurance: [
      { name: "Star Health", phone: "1800-425-2255" },
      { name: "ICICI Lombard", phone: "1800-2666" },
      { name: "United India Insurance", phone: "1800-425-5544" },
    ],
  },
  {
    id: 2,
    name: "MIOT International Hospital",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80",
    location: "Chennai",
    phone: "+91 44 4200 2288",
    treatments: ["orthopedics", "spine surgery", "joint replacement", "tetanus", "physiotherapy"],
    insurance: [
      { name: "Star Health", phone: "1800-425-2255" },
      { name: "HDFC Ergo", phone: "1800-2700-700" },
    ],
  },
  {
    id: 3,
    name: "Sri Ramakrishna Hospital",
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&q=80",
    location: "Coimbatore",
    phone: "+91 422 430 1000",
    treatments: ["emergency care", "rabies vaccine", "tetanus", "general surgery", "pediatrics"],
    insurance: [
      { name: "New India Assurance", phone: "1800-209-1415" },
      { name: "ICICI Lombard", phone: "1800-2666" },
      { name: "Star Health", phone: "1800-425-2255" },
    ],
  },
  {
    id: 4,
    name: "KG Hospital",
    image: "https://images.unsplash.com/photo-1504439468489-c8920d796a29?w=600&q=80",
    location: "Coimbatore",
    phone: "+91 422 257 0170",
    treatments: ["neurology", "cardiac care", "emergency care", "gastroenterology"],
    insurance: [
      { name: "Bajaj Allianz", phone: "1800-209-0144" },
      { name: "Star Health", phone: "1800-425-2255" },
    ],
  },
  {
    id: 5,
    name: "Meenakshi Mission Hospital",
    image: "https://images.unsplash.com/photo-1626315869436-d6781ba69d6e?w=600&q=80",
    location: "Madurai",
    phone: "+91 452 435 0000",
    treatments: ["heart surgery", "emergency care", "rabies vaccine", "diabetes care", "urology"],
    insurance: [
      { name: "Star Health", phone: "1800-425-2255" },
      { name: "ICICI Lombard", phone: "1800-2666" },
      { name: "Oriental Insurance", phone: "1800-118-485" },
    ],
  },
  {
    id: 6,
    name: "Velammal Medical College Hospital",
    image: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&q=80",
    location: "Madurai",
    phone: "+91 452 248 5858",
    treatments: ["tetanus", "rabies vaccine", "general medicine", "obstetrics", "emergency care"],
    insurance: [
      { name: "United India Insurance", phone: "1800-425-5544" },
      { name: "National Insurance", phone: "1800-345-0330" },
    ],
  },
  {
    id: 7,
    name: "Kavery Medical Centre",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80",
    location: "Trichy",
    phone: "+91 431 404 5555",
    treatments: ["cardiac surgery", "emergency care", "nephrology", "tetanus", "oncology"],
    insurance: [
      { name: "Star Health", phone: "1800-425-2255" },
      { name: "HDFC Ergo", phone: "1800-2700-700" },
      { name: "ICICI Lombard", phone: "1800-2666" },
    ],
  },
  {
    id: 8,
    name: "Srirangam Hospital",
    image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=600&q=80",
    location: "Trichy",
    phone: "+91 431 246 1234",
    treatments: ["rabies vaccine", "emergency care", "general surgery", "ENT", "ophthalmology"],
    insurance: [
      { name: "Bajaj Allianz", phone: "1800-209-0144" },
      { name: "New India Assurance", phone: "1800-209-1415" },
    ],
  },
];

export default hospitals;
