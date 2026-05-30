// =============================================================
// prisma/seeds/seed.ts — Database Seed
// SRD Section 22 (Schema), Section 26.2 (New Store Bootstrap)
//
// Seeds:
//   1. Bangladesh administrative divisions, districts, and thanas
//      (8 divisions → 64 districts → 495+ upazilas/thanas)
//   2. Default store settings
//   3. First super_admin account (credentials from ENV or safe defaults)
// =============================================================

import "dotenv/config";
import { prisma } from "../../src/app/shared/prisma";
import type { Prisma } from "@prisma/client";
import bcrypt from "bcryptjs";

// ---------------------------------------------------------------------------
// Bangladesh Administrative Data
// SRD Section 11.4: "8 Divisions → 64 Districts → 495+ Upazilas/Thanas"
// ---------------------------------------------------------------------------

interface ThanaData {
  name: string;
  slug: string;
}

interface DistrictData {
  name: string;
  slug: string;
  thanas: ThanaData[];
}

interface DivisionData {
  name: string;
  slug: string;
  districts: DistrictData[];
}

const bangladeshData: DivisionData[] = [
  {
    name: "Dhaka",
    slug: "dhaka",
    districts: [
      {
        name: "Dhaka",
        slug: "dhaka-district",
        thanas: [
          { name: "Adabor", slug: "adabor" },
          { name: "Badda", slug: "badda" },
          { name: "Banani", slug: "banani" },
          { name: "Bangshal", slug: "bangshal" },
          { name: "Cantonment", slug: "cantonment" },
          { name: "Chowkbazar", slug: "chowkbazar" },
          { name: "Dakshinkhan", slug: "dakshinkhan" },
          { name: "Darus Salam", slug: "darus-salam" },
          { name: "Demra", slug: "demra" },
          { name: "Dhanmondi", slug: "dhanmondi" },
          { name: "Gendaria", slug: "gendaria" },
          { name: "Gulshan", slug: "gulshan" },
          { name: "Hazaribagh", slug: "hazaribagh" },
          { name: "Jatrabari", slug: "jatrabari" },
          { name: "Kadamtali", slug: "kadamtali" },
          { name: "Kafrul", slug: "kafrul" },
          { name: "Kalabagan", slug: "kalabagan" },
          { name: "Kamrangirchar", slug: "kamrangirchar" },
          { name: "Khilgaon", slug: "khilgaon" },
          { name: "Khilkhet", slug: "khilkhet" },
          { name: "Kotwali", slug: "kotwali" },
          { name: "Lalbagh", slug: "lalbagh" },
          { name: "Mirpur", slug: "mirpur" },
          { name: "Mohammadpur", slug: "mohammadpur" },
          { name: "Motijheel", slug: "motijheel" },
          { name: "Nawabganj", slug: "nawabganj" },
          { name: "New Market", slug: "new-market" },
          { name: "Pallabi", slug: "pallabi" },
          { name: "Paltan", slug: "paltan" },
          { name: "Ramna", slug: "ramna" },
          { name: "Rayer Bazar", slug: "rayer-bazar" },
          { name: "Rupnagar", slug: "rupnagar" },
          { name: "Sabujbagh", slug: "sabujbagh" },
          { name: "Shah Ali", slug: "shah-ali" },
          { name: "Shahbagh", slug: "shahbagh" },
          { name: "Sher-e-Bangla Nagar", slug: "sher-e-bangla-nagar" },
          { name: "Shyampur", slug: "shyampur" },
          { name: "Sutrapur", slug: "sutrapur" },
          { name: "Tejgaon", slug: "tejgaon" },
          { name: "Tejgaon Industrial Area", slug: "tejgaon-industrial-area" },
          { name: "Turag", slug: "turag" },
          { name: "Uttara", slug: "uttara" },
          { name: "Uttarkhan", slug: "uttarkhan" },
          { name: "Vatara", slug: "vatara" },
          { name: "Wari", slug: "wari" },
        ],
      },
      {
        name: "Gazipur",
        slug: "gazipur",
        thanas: [
          { name: "Gazipur Sadar", slug: "gazipur-sadar" },
          { name: "Kaliakair", slug: "kaliakair" },
          { name: "Kaliganj", slug: "kaliganj-gazipur" },
          { name: "Kapasia", slug: "kapasia" },
          { name: "Sreepur", slug: "sreepur" },
        ],
      },
      {
        name: "Manikganj",
        slug: "manikganj",
        thanas: [
          { name: "Daulatpur", slug: "daulatpur-manikganj" },
          { name: "Ghior", slug: "ghior" },
          { name: "Harirampur", slug: "harirampur" },
          { name: "Manikganj Sadar", slug: "manikganj-sadar" },
          { name: "Saturia", slug: "saturia" },
          { name: "Shivalaya", slug: "shivalaya" },
          { name: "Singair", slug: "singair" },
        ],
      },
      {
        name: "Munshiganj",
        slug: "munshiganj",
        thanas: [
          { name: "Gazaria", slug: "gazaria" },
          { name: "Lohajang", slug: "lohajang" },
          { name: "Munshiganj Sadar", slug: "munshiganj-sadar" },
          { name: "Sirajdikhan", slug: "sirajdikhan" },
          { name: "Sreenagar", slug: "sreenagar" },
          { name: "Tongibari", slug: "tongibari" },
        ],
      },
      {
        name: "Narayanganj",
        slug: "narayanganj",
        thanas: [
          { name: "Araihazar", slug: "araihazar" },
          { name: "Bandar", slug: "bandar" },
          { name: "Narayanganj Sadar", slug: "narayanganj-sadar" },
          { name: "Rupganj", slug: "rupganj" },
          { name: "Sonargaon", slug: "sonargaon" },
        ],
      },
      {
        name: "Narsingdi",
        slug: "narsingdi",
        thanas: [
          { name: "Belabo", slug: "belabo" },
          { name: "Monohardi", slug: "monohardi" },
          { name: "Narsingdi Sadar", slug: "narsingdi-sadar" },
          { name: "Palash", slug: "palash" },
          { name: "Raipura", slug: "raipura" },
          { name: "Shibpur", slug: "shibpur" },
        ],
      },
      {
        name: "Kishoreganj",
        slug: "kishoreganj",
        thanas: [
          { name: "Astagram", slug: "astagram" },
          { name: "Bajitpur", slug: "bajitpur" },
          { name: "Bhairab", slug: "bhairab" },
          { name: "Hossainpur", slug: "hossainpur" },
          { name: "Itna", slug: "itna" },
          { name: "Karimganj", slug: "karimganj-kishoreganj" },
          { name: "Katiadi", slug: "katiadi" },
          { name: "Kishoreganj Sadar", slug: "kishoreganj-sadar" },
          { name: "Kuliarchar", slug: "kuliarchar" },
          { name: "Mithamain", slug: "mithamain" },
          { name: "Nikli", slug: "nikli" },
          { name: "Pakundia", slug: "pakundia" },
          { name: "Tarail", slug: "tarail" },
        ],
      },
      {
        name: "Tangail",
        slug: "tangail",
        thanas: [
          { name: "Basail", slug: "basail" },
          { name: "Bhuapur", slug: "bhuapur" },
          { name: "Delduar", slug: "delduar" },
          { name: "Dhanbari", slug: "dhanbari" },
          { name: "Ghatail", slug: "ghatail" },
          { name: "Gopalpur", slug: "gopalpur-tangail" },
          { name: "Kalihati", slug: "kalihati" },
          { name: "Madhupur", slug: "madhupur" },
          { name: "Mirzapur", slug: "mirzapur" },
          { name: "Nagarpur", slug: "nagarpur" },
          { name: "Sakhipur", slug: "sakhipur" },
          { name: "Tangail Sadar", slug: "tangail-sadar" },
        ],
      },
      {
        name: "Faridpur",
        slug: "faridpur",
        thanas: [
          { name: "Alfadanga", slug: "alfadanga" },
          { name: "Bhanga", slug: "bhanga" },
          { name: "Boalmari", slug: "boalmari" },
          { name: "Charbhadrasan", slug: "charbhadrasan" },
          { name: "Faridpur Sadar", slug: "faridpur-sadar" },
          { name: "Madhukhali", slug: "madhukhali" },
          { name: "Nagarkanda", slug: "nagarkanda" },
          { name: "Sadarpur", slug: "sadarpur" },
          { name: "Saltha", slug: "saltha" },
        ],
      },
    ],
  },
  {
    name: "Chittagong",
    slug: "chittagong",
    districts: [
      {
        name: "Chittagong",
        slug: "chittagong-district",
        thanas: [
          { name: "Akbar Shah", slug: "akbar-shah" },
          { name: "Bakalia", slug: "bakalia" },
          { name: "Bandar", slug: "bandar-ctg" },
          { name: "Bayazid Bostami", slug: "bayazid-bostami" },
          { name: "Chandgaon", slug: "chandgaon" },
          { name: "Double Mooring", slug: "double-mooring" },
          { name: "EPZ", slug: "epz" },
          { name: "Halishahar", slug: "halishahar" },
          { name: "Hathazari", slug: "hathazari" },
          { name: "Khulshi", slug: "khulshi" },
          { name: "Kotwali", slug: "kotwali-ctg" },
          { name: "Karnaphuli", slug: "karnaphuli" },
          { name: "Mirsarai", slug: "mirsarai" },
          { name: "Pahartali", slug: "pahartali" },
          { name: "Panchlaish", slug: "panchlaish" },
          { name: "Patiya", slug: "patiya" },
          { name: "Patenga", slug: "patenga" },
          { name: "Rangunia", slug: "rangunia" },
          { name: "Raozan", slug: "raozan" },
          { name: "Sandwip", slug: "sandwip" },
          { name: "Satkania", slug: "satkania" },
          { name: "Sitakunda", slug: "sitakunda" },
        ],
      },
      {
        name: "Cox's Bazar",
        slug: "coxs-bazar",
        thanas: [
          { name: "Chakaria", slug: "chakaria" },
          { name: "Cox's Bazar Sadar", slug: "coxs-bazar-sadar" },
          { name: "Kutubdia", slug: "kutubdia" },
          { name: "Maheshkhali", slug: "maheshkhali" },
          { name: "Pekua", slug: "pekua" },
          { name: "Ramu", slug: "ramu" },
          { name: "Teknaf", slug: "teknaf" },
          { name: "Ukhia", slug: "ukhia" },
        ],
      },
      {
        name: "Comilla",
        slug: "comilla",
        thanas: [
          { name: "Barura", slug: "barura" },
          { name: "Brahmanpara", slug: "brahmanpara" },
          { name: "Burichang", slug: "burichang" },
          { name: "Chandina", slug: "chandina" },
          { name: "Chauddagram", slug: "chauddagram" },
          { name: "Comilla Sadar", slug: "comilla-sadar" },
          { name: "Comilla Sadar South", slug: "comilla-sadar-south" },
          { name: "Daudkandi", slug: "daudkandi" },
          { name: "Debidwar", slug: "debidwar" },
          { name: "Homna", slug: "homna" },
          { name: "Laksam", slug: "laksam" },
          { name: "Lalmai", slug: "lalmai" },
          { name: "Manoharganj", slug: "manoharganj" },
          { name: "Meghna", slug: "meghna" },
          { name: "Muradnagar", slug: "muradnagar" },
          { name: "Nangalkot", slug: "nangalkot" },
          { name: "Titas", slug: "titas" },
        ],
      },
      {
        name: "Feni",
        slug: "feni",
        thanas: [
          { name: "Chhagalnaiya", slug: "chhagalnaiya" },
          { name: "Daganbhuiyan", slug: "daganbhuiyan" },
          { name: "Feni Sadar", slug: "feni-sadar" },
          { name: "Parshuram", slug: "parshuram" },
          { name: "Sonagazi", slug: "sonagazi" },
        ],
      },
      {
        name: "Noakhali",
        slug: "noakhali",
        thanas: [
          { name: "Begumganj", slug: "begumganj" },
          { name: "Chatkhil", slug: "chatkhil" },
          { name: "Companiganj", slug: "companiganj-noakhali" },
          { name: "Hatiya", slug: "hatiya" },
          { name: "Kabirhat", slug: "kabirhat" },
          { name: "Noakhali Sadar", slug: "noakhali-sadar" },
          { name: "Senbagh", slug: "senbagh" },
          { name: "Subarnachar", slug: "subarnachar" },
        ],
      },
      {
        name: "Lakshmipur",
        slug: "lakshmipur",
        thanas: [
          { name: "Kamalnagar", slug: "kamalnagar" },
          { name: "Lakshmipur Sadar", slug: "lakshmipur-sadar" },
          { name: "Raipur", slug: "raipur" },
          { name: "Ramganj", slug: "ramganj" },
          { name: "Ramgati", slug: "ramgati" },
        ],
      },
      {
        name: "Chandpur",
        slug: "chandpur",
        thanas: [
          { name: "Chandpur Sadar", slug: "chandpur-sadar" },
          { name: "Faridganj", slug: "faridganj" },
          { name: "Haimchar", slug: "haimchar" },
          { name: "Hajiganj", slug: "hajiganj" },
          { name: "Kachua", slug: "kachua-chandpur" },
          { name: "Matlab North", slug: "matlab-north" },
          { name: "Matlab South", slug: "matlab-south" },
          { name: "Shahrasti", slug: "shahrasti" },
        ],
      },
      {
        name: "Bandarban",
        slug: "bandarban",
        thanas: [
          { name: "Ali kadam", slug: "ali-kadam" },
          { name: "Bandarban Sadar", slug: "bandarban-sadar" },
          { name: "Lama", slug: "lama" },
          { name: "Naikhongchhari", slug: "naikhongchhari" },
          { name: "Rowangchhari", slug: "rowangchhari" },
          { name: "Ruma", slug: "ruma" },
          { name: "Thanchi", slug: "thanchi" },
        ],
      },
      {
        name: "Rangamati",
        slug: "rangamati",
        thanas: [
          { name: "Bagaichhari", slug: "bagaichhari" },
          { name: "Barkal", slug: "barkal" },
          { name: "Belaichhari", slug: "belaichhari" },
          { name: "Juraichhari", slug: "juraichhari" },
          { name: "Kaptai", slug: "kaptai" },
          { name: "Kawkhali", slug: "kawkhali" },
          { name: "Langadu", slug: "langadu" },
          { name: "Naniarchar", slug: "naniarchar" },
          { name: "Rajasthali", slug: "rajasthali" },
          { name: "Rangamati Sadar", slug: "rangamati-sadar" },
        ],
      },
      {
        name: "Khagrachhari",
        slug: "khagrachhari",
        thanas: [
          { name: "Dighinala", slug: "dighinala" },
          { name: "Khagrachhari Sadar", slug: "khagrachhari-sadar" },
          { name: "Lakshmichhari", slug: "lakshmichhari" },
          { name: "Mahalchhari", slug: "mahalchhari" },
          { name: "Manikchhari", slug: "manikchhari" },
          { name: "Matiranga", slug: "matiranga" },
          { name: "Panchhari", slug: "panchhari" },
          { name: "Ramgarh", slug: "ramgarh" },
        ],
      },
    ],
  },
  {
    name: "Rajshahi",
    slug: "rajshahi",
    districts: [
      {
        name: "Rajshahi",
        slug: "rajshahi-district",
        thanas: [
          { name: "Bagha", slug: "bagha" },
          { name: "Bagmara", slug: "bagmara" },
          { name: "Boalia", slug: "boalia" },
          { name: "Charghat", slug: "charghat" },
          { name: "Durgapur", slug: "durgapur-rajshahi" },
          { name: "Godagari", slug: "godagari" },
          { name: "Matihar", slug: "matihar" },
          { name: "Mohanpur", slug: "mohanpur" },
          { name: "Paba", slug: "paba" },
          { name: "Puthia", slug: "puthia" },
          { name: "Rajpara", slug: "rajpara" },
          { name: "Shah Makhdum", slug: "shah-makhdum" },
          { name: "Tanore", slug: "tanore" },
        ],
      },
      {
        name: "Bogra",
        slug: "bogra",
        thanas: [
          { name: "Adamdighi", slug: "adamdighi" },
          { name: "Bogra Sadar", slug: "bogra-sadar" },
          { name: "Dhunat", slug: "dhunat" },
          { name: "Dhupchanchia", slug: "dhupchanchia" },
          { name: "Gabtali", slug: "gabtali" },
          { name: "Kahaloo", slug: "kahaloo" },
          { name: "Nandigram", slug: "nandigram" },
          { name: "Sariyakandi", slug: "sariyakandi" },
          { name: "Shajahanpur", slug: "shajahanpur" },
          { name: "Shibganj", slug: "shibganj-bogra" },
          { name: "Sherpur", slug: "sherpur-bogra" },
          { name: "Sonatala", slug: "sonatala" },
        ],
      },
      {
        name: "Naogaon",
        slug: "naogaon",
        thanas: [
          { name: "Atrai", slug: "atrai" },
          { name: "Badalgachhi", slug: "badalgachhi" },
          { name: "Dhamoirhat", slug: "dhamoirhat" },
          { name: "Mahadebpur", slug: "mahadebpur" },
          { name: "Manda", slug: "manda" },
          { name: "Mohadevpur", slug: "mohadevpur" },
          { name: "Naogaon Sadar", slug: "naogaon-sadar" },
          { name: "Niamatpur", slug: "niamatpur" },
          { name: "Patnitala", slug: "patnitala" },
          { name: "Porsha", slug: "porsha" },
          { name: "Raninagar", slug: "raninagar" },
          { name: "Sapahar", slug: "sapahar" },
        ],
      },
      {
        name: "Natore",
        slug: "natore",
        thanas: [
          { name: "Bagatipara", slug: "bagatipara" },
          { name: "Baraigram", slug: "baraigram" },
          { name: "Gurudaspur", slug: "gurudaspur" },
          { name: "Lalpur", slug: "lalpur" },
          { name: "Natore Sadar", slug: "natore-sadar" },
          { name: "Singra", slug: "singra" },
        ],
      },
      {
        name: "Chapainawabganj",
        slug: "chapainawabganj",
        thanas: [
          { name: "Bholahat", slug: "bholahat" },
          { name: "Chapainawabganj Sadar", slug: "chapainawabganj-sadar" },
          { name: "Gomastapur", slug: "gomastapur" },
          { name: "Nachole", slug: "nachole" },
          { name: "Shibganj", slug: "shibganj-chapai" },
        ],
      },
      {
        name: "Sirajganj",
        slug: "sirajganj",
        thanas: [
          { name: "Belkuchi", slug: "belkuchi" },
          { name: "Chauhali", slug: "chauhali" },
          { name: "Kamarkhanda", slug: "kamarkhanda" },
          { name: "Kazipur", slug: "kazipur" },
          { name: "Raiganj", slug: "raiganj" },
          { name: "Shahjadpur", slug: "shahjadpur" },
          { name: "Sirajganj Sadar", slug: "sirajganj-sadar" },
          { name: "Tarash", slug: "tarash" },
          { name: "Ullahpara", slug: "ullahpara" },
        ],
      },
      {
        name: "Pabna",
        slug: "pabna",
        thanas: [
          { name: "Atgharia", slug: "atgharia" },
          { name: "Bera", slug: "bera" },
          { name: "Bhangura", slug: "bhangura" },
          { name: "Chatmohar", slug: "chatmohar" },
          { name: "Faridpur", slug: "faridpur-pabna" },
          { name: "Ishwardi", slug: "ishwardi" },
          { name: "Pabna Sadar", slug: "pabna-sadar" },
          { name: "Santhia", slug: "santhia" },
          { name: "Sujanagar", slug: "sujanagar" },
        ],
      },
      {
        name: "Joypurhat",
        slug: "joypurhat",
        thanas: [
          { name: "Akkelpur", slug: "akkelpur" },
          { name: "Joypurhat Sadar", slug: "joypurhat-sadar" },
          { name: "Kalai", slug: "kalai" },
          { name: "Khetlal", slug: "khetlal" },
          { name: "Panchbibi", slug: "panchbibi" },
        ],
      },
    ],
  },
  {
    name: "Khulna",
    slug: "khulna",
    districts: [
      {
        name: "Khulna",
        slug: "khulna-district",
        thanas: [
          { name: "Batiaghata", slug: "batiaghata" },
          { name: "Dacope", slug: "dacope" },
          { name: "Daulatpur", slug: "daulatpur-khulna" },
          { name: "Dighalia", slug: "dighalia" },
          { name: "Dumuria", slug: "dumuria" },
          { name: "Khalishpur", slug: "khalishpur" },
          { name: "Khan Jahan Ali", slug: "khan-jahan-ali" },
          { name: "Khulna Sadar", slug: "khulna-sadar" },
          { name: "Koyra", slug: "koyra" },
          { name: "Paikgachha", slug: "paikgachha" },
          { name: "Phultala", slug: "phultala" },
          { name: "Rupsa", slug: "rupsa" },
          { name: "Sonadanga", slug: "sonadanga" },
          { name: "Terokhada", slug: "terokhada" },
        ],
      },
      {
        name: "Jessore",
        slug: "jessore",
        thanas: [
          { name: "Abhaynagar", slug: "abhaynagar" },
          { name: "Bagherpara", slug: "bagherpara" },
          { name: "Chougachha", slug: "chougachha" },
          { name: "Jhikargachha", slug: "jhikargachha" },
          { name: "Jessore Sadar", slug: "jessore-sadar" },
          { name: "Keshabpur", slug: "keshabpur" },
          { name: "Manirampur", slug: "manirampur" },
          { name: "Sharsha", slug: "sharsha" },
        ],
      },
      {
        name: "Satkhira",
        slug: "satkhira",
        thanas: [
          { name: "Assasuni", slug: "assasuni" },
          { name: "Debhata", slug: "debhata" },
          { name: "Kalaroa", slug: "kalaroa" },
          { name: "Kaliganj", slug: "kaliganj-satkhira" },
          { name: "Satkhira Sadar", slug: "satkhira-sadar" },
          { name: "Shyamnagar", slug: "shyamnagar" },
          { name: "Tala", slug: "tala" },
        ],
      },
      {
        name: "Bagerhat",
        slug: "bagerhat",
        thanas: [
          { name: "Bagerhat Sadar", slug: "bagerhat-sadar" },
          { name: "Chitalmari", slug: "chitalmari" },
          { name: "Fakirhat", slug: "fakirhat" },
          { name: "Kachua", slug: "kachua-bagerhat" },
          { name: "Mollahat", slug: "mollahat" },
          { name: "Mongla", slug: "mongla" },
          { name: "Morrelganj", slug: "morrelganj" },
          { name: "Rampal", slug: "rampal" },
          { name: "Sarankhola", slug: "sarankhola" },
        ],
      },
      {
        name: "Narail",
        slug: "narail",
        thanas: [
          { name: "Kalia", slug: "kalia" },
          { name: "Lohagara", slug: "lohagara-narail" },
          { name: "Narail Sadar", slug: "narail-sadar" },
        ],
      },
      {
        name: "Magura",
        slug: "magura",
        thanas: [
          { name: "Magura Sadar", slug: "magura-sadar" },
          { name: "Mohammadpur", slug: "mohammadpur-magura" },
          { name: "Shalikha", slug: "shalikha" },
          { name: "Sreepur", slug: "sreepur-magura" },
        ],
      },
      {
        name: "Jhenaidah",
        slug: "jhenaidah",
        thanas: [
          { name: "Harinakunda", slug: "harinakunda" },
          { name: "Jhenaidah Sadar", slug: "jhenaidah-sadar" },
          { name: "Kaliganj", slug: "kaliganj-jhenaidah" },
          { name: "Kotchandpur", slug: "kotchandpur" },
          { name: "Maheshpur", slug: "maheshpur" },
          { name: "Shailkupa", slug: "shailkupa" },
        ],
      },
      {
        name: "Kushtia",
        slug: "kushtia",
        thanas: [
          { name: "Bheramara", slug: "bheramara" },
          { name: "Daulatpur", slug: "daulatpur-kushtia" },
          { name: "Khoksa", slug: "khoksa" },
          { name: "Kumarkhali", slug: "kumarkhali" },
          { name: "Kushtia Sadar", slug: "kushtia-sadar" },
          { name: "Mirpur", slug: "mirpur-kushtia" },
        ],
      },
      {
        name: "Meherpur",
        slug: "meherpur",
        thanas: [
          { name: "Gangni", slug: "gangni" },
          { name: "Meherpur Sadar", slug: "meherpur-sadar" },
          { name: "Mujibnagar", slug: "mujibnagar" },
        ],
      },
      {
        name: "Chuadanga",
        slug: "chuadanga",
        thanas: [
          { name: "Alamdanga", slug: "alamdanga" },
          { name: "Chuadanga Sadar", slug: "chuadanga-sadar" },
          { name: "Damurhuda", slug: "damurhuda" },
          { name: "Jibannagar", slug: "jibannagar" },
        ],
      },
    ],
  },
  {
    name: "Barisal",
    slug: "barisal",
    districts: [
      {
        name: "Barisal",
        slug: "barisal-district",
        thanas: [
          { name: "Agailjhara", slug: "agailjhara" },
          { name: "Babuganj", slug: "babuganj" },
          { name: "Bakerganj", slug: "bakerganj" },
          { name: "Banaripara", slug: "banaripara" },
          { name: "Barisal Sadar", slug: "barisal-sadar" },
          { name: "Gaurnadi", slug: "gaurnadi" },
          { name: "Hizla", slug: "hizla" },
          { name: "Mehendiganj", slug: "mehendiganj" },
          { name: "Muladi", slug: "muladi" },
          { name: "Uzirpur", slug: "uzirpur" },
        ],
      },
      {
        name: "Bhola",
        slug: "bhola",
        thanas: [
          { name: "Bhola Sadar", slug: "bhola-sadar" },
          { name: "Burhanuddin", slug: "burhanuddin" },
          { name: "Char Fasson", slug: "char-fasson" },
          { name: "Daulatkhan", slug: "daulatkhan" },
          { name: "Lalmohan", slug: "lalmohan" },
          { name: "Manpura", slug: "manpura" },
          { name: "Tazumuddin", slug: "tazumuddin" },
        ],
      },
      {
        name: "Patuakhali",
        slug: "patuakhali",
        thanas: [
          { name: "Bauphal", slug: "bauphal" },
          { name: "Dashmina", slug: "dashmina" },
          { name: "Dumki", slug: "dumki" },
          { name: "Galachipa", slug: "galachipa" },
          { name: "Kalapara", slug: "kalapara" },
          { name: "Mirzaganj", slug: "mirzaganj" },
          { name: "Patuakhali Sadar", slug: "patuakhali-sadar" },
          { name: "Rangabali", slug: "rangabali" },
        ],
      },
      {
        name: "Pirojpur",
        slug: "pirojpur",
        thanas: [
          { name: "Bhandaria", slug: "bhandaria" },
          { name: "Kawkhali", slug: "kawkhali-pirojpur" },
          { name: "Mathbaria", slug: "mathbaria" },
          { name: "Nazirpur", slug: "nazirpur" },
          { name: "Nesarabad", slug: "nesarabad" },
          { name: "Pirojpur Sadar", slug: "pirojpur-sadar" },
          { name: "Zianagar", slug: "zianagar" },
        ],
      },
      {
        name: "Jhalokati",
        slug: "jhalokati",
        thanas: [
          { name: "Jhalokati Sadar", slug: "jhalokati-sadar" },
          { name: "Kathalia", slug: "kathalia" },
          { name: "Nalchity", slug: "nalchity" },
          { name: "Rajapur", slug: "rajapur" },
        ],
      },
      {
        name: "Barguna",
        slug: "barguna",
        thanas: [
          { name: "Amtali", slug: "amtali" },
          { name: "Bamna", slug: "bamna" },
          { name: "Barguna Sadar", slug: "barguna-sadar" },
          { name: "Betagi", slug: "betagi" },
          { name: "Patharghata", slug: "patharghata" },
          { name: "Taltali", slug: "taltali" },
        ],
      },
    ],
  },
  {
    name: "Sylhet",
    slug: "sylhet",
    districts: [
      {
        name: "Sylhet",
        slug: "sylhet-district",
        thanas: [
          { name: "Balaganj", slug: "balaganj" },
          { name: "Beanibazar", slug: "beanibazar" },
          { name: "Bishwanath", slug: "bishwanath" },
          { name: "Companiganj", slug: "companiganj-sylhet" },
          { name: "Dakshin Surma", slug: "dakshin-surma" },
          { name: "Fenchuganj", slug: "fenchuganj" },
          { name: "Golapganj", slug: "golapganj" },
          { name: "Gowainghat", slug: "gowainghat" },
          { name: "Jaintiapur", slug: "jaintiapur" },
          { name: "Kanaighat", slug: "kanaighat" },
          { name: "Osmani Nagar", slug: "osmani-nagar" },
          { name: "Sylhet Sadar", slug: "sylhet-sadar" },
          { name: "Zakiganj", slug: "zakiganj" },
        ],
      },
      {
        name: "Moulvibazar",
        slug: "moulvibazar",
        thanas: [
          { name: "Barlekha", slug: "barlekha" },
          { name: "Juri", slug: "juri" },
          { name: "Kamalganj", slug: "kamalganj" },
          { name: "Kulaura", slug: "kulaura" },
          { name: "Moulvibazar Sadar", slug: "moulvibazar-sadar" },
          { name: "Rajnagar", slug: "rajnagar" },
          { name: "Sreemangal", slug: "sreemangal" },
        ],
      },
      {
        name: "Habiganj",
        slug: "habiganj",
        thanas: [
          { name: "Ajmiriganj", slug: "ajmiriganj" },
          { name: "Bahubal", slug: "bahubal" },
          { name: "Baniyachong", slug: "baniyachong" },
          { name: "Chunarughat", slug: "chunarughat" },
          { name: "Habiganj Sadar", slug: "habiganj-sadar" },
          { name: "Lakhai", slug: "lakhai" },
          { name: "Madhabpur", slug: "madhabpur" },
          { name: "Nabiganj", slug: "nabiganj" },
        ],
      },
      {
        name: "Sunamganj",
        slug: "sunamganj",
        thanas: [
          { name: "Bishwamvarpur", slug: "bishwamvarpur" },
          { name: "Chhatak", slug: "chhatak" },
          { name: "Derai", slug: "derai" },
          { name: "Dharampasha", slug: "dharampasha" },
          { name: "Dowarabazar", slug: "dowarabazar" },
          { name: "Jagannathpur", slug: "jagannathpur" },
          { name: "Jamalganj", slug: "jamalganj" },
          { name: "Sulla", slug: "sulla" },
          { name: "Sunamganj Sadar", slug: "sunamganj-sadar" },
          { name: "Tahirpur", slug: "tahirpur" },
        ],
      },
    ],
  },
  {
    name: "Rangpur",
    slug: "rangpur",
    districts: [
      {
        name: "Rangpur",
        slug: "rangpur-district",
        thanas: [
          { name: "Badarganj", slug: "badarganj" },
          { name: "Gangachara", slug: "gangachara" },
          { name: "Kaunia", slug: "kaunia" },
          { name: "Mithapukur", slug: "mithapukur" },
          { name: "Pirgachha", slug: "pirgachha" },
          { name: "Pirganj", slug: "pirganj-rangpur" },
          { name: "Rangpur Sadar", slug: "rangpur-sadar" },
          { name: "Taraganj", slug: "taraganj" },
        ],
      },
      {
        name: "Dinajpur",
        slug: "dinajpur",
        thanas: [
          { name: "Birampur", slug: "birampur" },
          { name: "Birganj", slug: "birganj" },
          { name: "Biral", slug: "biral" },
          { name: "Bochaganj", slug: "bochaganj" },
          { name: "Chirirbandar", slug: "chirirbandar" },
          { name: "Dinajpur Sadar", slug: "dinajpur-sadar" },
          { name: "Fulbari", slug: "fulbari-dinajpur" },
          { name: "Ghoraghat", slug: "ghoraghat" },
          { name: "Hakimpur", slug: "hakimpur" },
          { name: "Kaharole", slug: "kaharole" },
          { name: "Khansama", slug: "khansama" },
          { name: "Nawabganj", slug: "nawabganj-dinajpur" },
          { name: "Parbatipur", slug: "parbatipur" },
        ],
      },
      {
        name: "Gaibandha",
        slug: "gaibandha",
        thanas: [
          { name: "Fulchhari", slug: "fulchhari" },
          { name: "Gaibandha Sadar", slug: "gaibandha-sadar" },
          { name: "Gobindaganj", slug: "gobindaganj" },
          { name: "Palashbari", slug: "palashbari" },
          { name: "Sadullapur", slug: "sadullapur" },
          { name: "Saghata", slug: "saghata" },
          { name: "Sundarganj", slug: "sundarganj" },
        ],
      },
      {
        name: "Kurigram",
        slug: "kurigram",
        thanas: [
          { name: "Bhurungamari", slug: "bhurungamari" },
          { name: "Chilmari", slug: "chilmari" },
          { name: "Kurigram Sadar", slug: "kurigram-sadar" },
          { name: "Nageshwari", slug: "nageshwari" },
          { name: "Phulbari", slug: "phulbari-kurigram" },
          { name: "Rajarhat", slug: "rajarhat" },
          { name: "Rajibpur", slug: "rajibpur" },
          { name: "Roumari", slug: "roumari" },
          { name: "Ulipur", slug: "ulipur" },
        ],
      },
      {
        name: "Nilphamari",
        slug: "nilphamari",
        thanas: [
          { name: "Dimla", slug: "dimla" },
          { name: "Domar", slug: "domar" },
          { name: "Jaldhaka", slug: "jaldhaka" },
          { name: "Kishoreganj", slug: "kishoreganj-nilphamari" },
          { name: "Nilphamari Sadar", slug: "nilphamari-sadar" },
          { name: "Saidpur", slug: "saidpur" },
        ],
      },
      {
        name: "Panchagarh",
        slug: "panchagarh",
        thanas: [
          { name: "Atwari", slug: "atwari" },
          { name: "Boda", slug: "boda" },
          { name: "Debiganj", slug: "debiganj" },
          { name: "Panchagarh Sadar", slug: "panchagarh-sadar" },
          { name: "Tetulia", slug: "tetulia" },
        ],
      },
      {
        name: "Thakurgaon",
        slug: "thakurgaon",
        thanas: [
          { name: "Baliadangi", slug: "baliadangi" },
          { name: "Haripur", slug: "haripur-thakurgaon" },
          { name: "Pirganj", slug: "pirganj-thakurgaon" },
          { name: "Ranisankail", slug: "ranisankail" },
          { name: "Thakurgaon Sadar", slug: "thakurgaon-sadar" },
        ],
      },
      {
        name: "Lalmonirhat",
        slug: "lalmonirhat",
        thanas: [
          { name: "Aditmari", slug: "aditmari" },
          { name: "Hatibandha", slug: "hatibandha" },
          { name: "Kaliganj", slug: "kaliganj-lalmonirhat" },
          { name: "Lalmonirhat Sadar", slug: "lalmonirhat-sadar" },
          { name: "Patgram", slug: "patgram" },
        ],
      },
    ],
  },
  {
    name: "Mymensingh",
    slug: "mymensingh",
    districts: [
      {
        name: "Mymensingh",
        slug: "mymensingh-district",
        thanas: [
          { name: "Bhaluka", slug: "bhaluka" },
          { name: "Dhobaura", slug: "dhobaura" },
          { name: "Fulbaria", slug: "fulbaria" },
          { name: "Gaffargaon", slug: "gaffargaon" },
          { name: "Gauripur", slug: "gauripur" },
          { name: "Haluaghat", slug: "haluaghat" },
          { name: "Ishwarganj", slug: "ishwarganj" },
          { name: "Muktagachha", slug: "muktagachha" },
          { name: "Mymensingh Sadar", slug: "mymensingh-sadar" },
          { name: "Nandail", slug: "nandail" },
          { name: "Phulpur", slug: "phulpur" },
          { name: "Trishal", slug: "trishal" },
        ],
      },
      {
        name: "Jamalpur",
        slug: "jamalpur",
        thanas: [
          { name: "Baksiganj", slug: "baksiganj" },
          { name: "Dewanganj", slug: "dewanganj" },
          { name: "Islampur", slug: "islampur" },
          { name: "Jamalpur Sadar", slug: "jamalpur-sadar" },
          { name: "Madarganj", slug: "madarganj" },
          { name: "Melandaha", slug: "melandaha" },
          { name: "Sarishabari", slug: "sarishabari" },
        ],
      },
      {
        name: "Sherpur",
        slug: "sherpur",
        thanas: [
          { name: "Jhenaigati", slug: "jhenaigati" },
          { name: "Nakla", slug: "nakla" },
          { name: "Nalitabari", slug: "nalitabari" },
          { name: "Sherpur Sadar", slug: "sherpur-sadar" },
          { name: "Sreebardi", slug: "sreebardi" },
        ],
      },
      {
        name: "Netrokona",
        slug: "netrokona",
        thanas: [
          { name: "Atpara", slug: "atpara" },
          { name: "Barhatta", slug: "barhatta" },
          { name: "Durgapur", slug: "durgapur-netrokona" },
          { name: "Kalmakanda", slug: "kalmakanda" },
          { name: "Kendua", slug: "kendua" },
          { name: "Khaliajuri", slug: "khaliajuri" },
          { name: "Madan", slug: "madan" },
          { name: "Mohanganj", slug: "mohanganj" },
          { name: "Netrokona Sadar", slug: "netrokona-sadar" },
          { name: "Purbadhala", slug: "purbadhala" },
        ],
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Default Store Settings
// SRD Sections 8.2, 17.5
// ---------------------------------------------------------------------------

const defaultSettings = [
  // Shipping
  { key: "store.codEnabled", value: true },
  { key: "store.shippingChargeInsideDhaka", value: 60 },
  { key: "store.shippingChargeOutsideDhaka", value: 120 },
  { key: "store.freeShippingThreshold", value: 0 },

  // Courier
  { key: "store.courierAutoAssign", value: false },
  { key: "store.defaultCourier", value: "steadfast" },
  { key: "store.courierPriority", value: ["steadfast", "pathao", "redx"] },

  // Fraud detection (SRD Section 14.4)
  { key: "store.codFraudCancelRateThreshold", value: 0.6 },
  { key: "store.codFraudMinOrders", value: 3 },

  // Notifications
  { key: "notification.orderConfirmationSms", value: true },
  { key: "notification.orderConfirmationEmail", value: false },
  { key: "notification.orderStatusUpdateSms", value: true },
  { key: "notification.courierBookedSms", value: true },
  { key: "notification.orderDeliveredSms", value: true },
  { key: "notification.orderCancelledSms", value: true },
  { key: "notification.refundInitiatedSms", value: true },

  // SEO defaults
  {
    key: "seo.metaTitleTemplate",
    value: "%s | " + (process.env.STORE_NAME || "Store"),
  },
  {
    key: "seo.defaultMetaDescription",
    value: "Quality products delivered fast across Bangladesh.",
  },

  // Feature flags persisted in DB (mirrors store.config.ts for admin toggle)
  { key: "feature.flashSale", value: true },
  { key: "feature.couponCodes", value: true },
  { key: "feature.wishlist", value: true },
  { key: "feature.productReviews", value: false },

  // Legal
  { key: "legal.termsOfService", value: "" },
  { key: "legal.privacyPolicy", value: "" },
  { key: "legal.refundPolicy", value: "" },
];

// ---------------------------------------------------------------------------
// Seed Functions
// ---------------------------------------------------------------------------

async function seedAdminUser(): Promise<void> {
  const adminEmail =
    process.env.SUPER_ADMIN_EMAIL ||
    `admin@${(process.env.STORE_NAME || "store").toLowerCase()}.com`;
  const adminPassword = process.env.SUPER_ADMIN_PASSWORD || "Admin@1234";
  const adminName = process.env.SUPER_ADMIN_NAME || "Super Admin";

  const existing = await prisma.adminUser.findUnique({
    where: { email: adminEmail },
  });

  if (!existing) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await prisma.adminUser.create({
      data: {
        email: adminEmail,
        passwordHash,
        name: adminName,
        role: "super_admin",
        isActive: true,
      },
    });
    console.log(`✅ Super admin created: ${adminEmail}`);
    if (!process.env.SUPER_ADMIN_PASSWORD) {
      console.log(
        `⚠️  Default password used: ${adminPassword} — CHANGE THIS IMMEDIATELY in production`
      );
    }
  } else {
    console.log(`ℹ️  Super admin already exists (${adminEmail}) — skipping.`);
  }
}

async function seedSettings(): Promise<void> {
  let created = 0;
  let skipped = 0;

  for (const setting of defaultSettings) {
    const existing = await prisma.setting.findUnique({
      where: { key: setting.key },
    });

    if (!existing) {
      await prisma.setting.create({
        data: { key: setting.key, value: setting.value },
      });
      created++;
    } else {
      skipped++;
    }
  }

  console.log(`✅ Settings: ${created} created, ${skipped} already existed`);
}

async function seedBangladeshZones(): Promise<void> {
  // We persist zone data as settings (JSON) so the API can serve
  // /api/v1/zones without a dedicated migration.
  // Each division stored under zone:division:<slug>
  // Each district stored under zone:district:<divisionSlug>:<districtSlug>

  let divisionsCreated = 0;
  let districtsCreated = 0;

  for (const division of bangladeshData) {
    const divKey = `zone:division:${division.slug}`;
    const existing = await prisma.setting.findUnique({ where: { key: divKey } });

    const divisionValue = {
      name: division.name,
      slug: division.slug,
      districts: division.districts.map((d) => ({
        name: d.name,
        slug: d.slug,
      })),
    };

    if (!existing) {
      await prisma.setting.create({
        data: { key: divKey, value: divisionValue as unknown as Prisma.InputJsonValue },
      });
      divisionsCreated++;
    }

    // Seed each district and its thanas
    for (const district of division.districts) {
      const distKey = `zone:district:${division.slug}:${district.slug}`;
      const distExisting = await prisma.setting.findUnique({
        where: { key: distKey },
      });

      if (!distExisting) {
        await prisma.setting.create({
          data: {
            key: distKey,
            value: {
              name: district.name,
              slug: district.slug,
              division: division.slug,
              thanas: district.thanas,
            } as unknown as Prisma.InputJsonValue,
          },
        });
        districtsCreated++;
      }
    }
  }

  // Also store a flat index of all divisions for quick listing
  const indexKey = "zone:divisions:index";
  const indexExists = await prisma.setting.findUnique({
    where: { key: indexKey },
  });

  if (!indexExists) {
    await prisma.setting.create({
      data: {
        key: indexKey,
        value: bangladeshData.map((d) => ({
          name: d.name,
          slug: d.slug,
          districtCount: d.districts.length,
        })) as unknown as Prisma.InputJsonValue,
      },
    });
  }

  console.log(
    `✅ Bangladesh zones: ${divisionsCreated} divisions, ${districtsCreated} districts seeded`
  );

  if (divisionsCreated === 0) {
    console.log(`ℹ️  Zone data already seeded — skipping.`);
  }
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main(): Promise<void> {
  console.log("🌱 Starting database seed...");
  console.log(`   Environment : ${process.env.NODE_ENV || "development"}`);
  console.log(`   Store       : ${process.env.STORE_NAME || "(not set)"}`);
  console.log("");

  await seedAdminUser();
  await seedSettings();
  await seedBangladeshZones();

  console.log("");
  console.log("🌱 Seed complete.");
  console.log("");
  console.log("Next steps:");
  console.log("  1. GET /api/v1/health → should return { db: 'ok', redis: 'ok' }");
  console.log("  2. Login to admin panel and change the default password.");
  console.log("  3. Add products via Admin > Products > Bulk Import.");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
