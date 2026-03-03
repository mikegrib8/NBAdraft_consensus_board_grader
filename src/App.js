import React, { useState, useEffect } from "react";

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#111827",
    color: "#f3f4f6",
    padding: "24px",
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  innerContainer: { maxWidth: "900px", margin: "0 auto" },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "24px",
  },
  title: { fontSize: "32px", fontWeight: "bold", color: "#60a5fa", margin: 0 },
  subtitle: { color: "#9ca3af", fontSize: "14px", marginTop: "4px" },
  adminBtn: {
    background: "none",
    border: "none",
    color: "#6b7280",
    cursor: "pointer",
    fontSize: "12px",
  },
  gridRow: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "16px",
    marginBottom: "16px",
  },
  label: {
    display: "block",
    fontSize: "12px",
    color: "#9ca3af",
    marginBottom: "4px",
  },
  input: {
    width: "100%",
    backgroundColor: "#1f2937",
    border: "1px solid #374151",
    borderRadius: "6px",
    padding: "10px 12px",
    color: "#f3f4f6",
    fontSize: "14px",
    boxSizing: "border-box",
  },
  select: {
    width: "100%",
    backgroundColor: "#1f2937",
    border: "1px solid #374151",
    borderRadius: "6px",
    padding: "10px 12px",
    color: "#f3f4f6",
    fontSize: "14px",
    boxSizing: "border-box",
  },
  textarea: {
    width: "100%",
    height: "220px",
    backgroundColor: "#1f2937",
    border: "1px solid #374151",
    borderRadius: "6px",
    padding: "12px",
    color: "#f3f4f6",
    fontSize: "14px",
    fontFamily: "monospace",
    resize: "vertical",
    boxSizing: "border-box",
  },
  proofBox: {
    backgroundColor: "#1f2937",
    borderRadius: "8px",
    padding: "16px",
    marginBottom: "16px",
  },
  proofTitle: {
    fontWeight: "bold",
    fontSize: "14px",
    color: "#facc15",
    marginBottom: "8px",
  },
  proofDesc: { color: "#9ca3af", fontSize: "12px", marginBottom: "12px" },
  proofTextarea: {
    width: "100%",
    height: "60px",
    backgroundColor: "#374151",
    border: "1px solid #4b5563",
    borderRadius: "6px",
    padding: "10px 12px",
    color: "#f3f4f6",
    fontSize: "14px",
    resize: "none",
    boxSizing: "border-box",
    marginTop: "12px",
  },
  buttonRow: { display: "flex", gap: "12px", marginBottom: "24px" },
  btnPrimary: {
    flex: 1,
    backgroundColor: "#2563eb",
    color: "white",
    fontWeight: "bold",
    padding: "14px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
  },
  btnSuccess: {
    flex: 1,
    backgroundColor: "#16a34a",
    color: "white",
    fontWeight: "bold",
    padding: "14px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
  },
  btnDisabled: {
    flex: 1,
    backgroundColor: "#374151",
    color: "#6b7280",
    fontWeight: "bold",
    padding: "14px",
    borderRadius: "6px",
    border: "none",
    cursor: "not-allowed",
    fontSize: "16px",
  },
  scoreBox: {
    backgroundColor: "#1f2937",
    borderRadius: "8px",
    padding: "24px",
    textAlign: "center",
    marginBottom: "16px",
  },
  scoreNum: { fontSize: "56px", fontWeight: "bold", margin: 0 },
  scoreLabel: { color: "#9ca3af", fontSize: "14px" },
  card: {
    backgroundColor: "#1f2937",
    borderRadius: "8px",
    padding: "16px",
    marginBottom: "16px",
  },
  cardTitle: { fontWeight: "bold", marginBottom: "12px", fontSize: "16px" },
  missRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#374151",
    borderRadius: "6px",
    padding: "10px 12px",
    marginBottom: "8px",
    fontSize: "14px",
  },
  missGrb: { fontFamily: "monospace", color: "#f87171" },
  warningText: { color: "#fbbf24", fontSize: "14px" },
  consensusRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "14px",
    padding: "6px 0",
    borderBottom: "1px solid #374151",
  },
  footer: {
    textAlign: "center",
    color: "#6b7280",
    fontSize: "12px",
    marginTop: "32px",
  },
  adminPanel: {
    backgroundColor: "#1f2937",
    borderRadius: "8px",
    padding: "16px",
    marginBottom: "24px",
    border: "1px solid #374151",
  },
  adminHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px",
  },
  adminTitle: { fontWeight: "bold", color: "#4ade80" },
  tabRow: {
    display: "flex",
    gap: "8px",
    marginBottom: "16px",
    flexWrap: "wrap",
  },
  tab: {
    padding: "6px 12px",
    borderRadius: "4px",
    border: "none",
    cursor: "pointer",
    fontSize: "14px",
  },
  pendingCard: {
    backgroundColor: "#374151",
    borderRadius: "6px",
    padding: "12px",
    marginBottom: "12px",
  },
  smallBtn: {
    padding: "6px 12px",
    borderRadius: "4px",
    border: "none",
    cursor: "pointer",
    fontSize: "14px",
    marginRight: "8px",
  },
  linkBtn: {
    background: "none",
    border: "none",
    color: "#60a5fa",
    cursor: "pointer",
    fontSize: "14px",
    padding: 0,
  },
  unmatchedRow: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    backgroundColor: "#451a03",
    borderRadius: "4px",
    padding: "8px",
    marginBottom: "6px",
    fontSize: "13px",
  },
  mappingInput: {
    flex: 1,
    backgroundColor: "#1f2937",
    border: "1px solid #4b5563",
    borderRadius: "4px",
    padding: "6px 8px",
    color: "#f3f4f6",
    fontSize: "13px",
  },
};

const REDRAFT_DATA = {
  2011: [
    { n: "Kawhi Leonard", g: 6.92, p: 15, o: 0 },
    { n: "Jimmy Butler", g: 4.13, p: 30, o: 0 },
    { n: "Kyrie Irving", g: 3.84, p: 1, o: 0 },
    { n: "Kemba Walker", g: 3.62, p: 9, o: 0 },
    { n: "Klay Thompson", g: 2.49, p: 11, o: 0 },
    { n: "Nikola Mirotic", g: 2.07, p: 23, o: 0 },
    { n: "Nikola Vucevic", g: 2.0, p: 16, o: 0 },
    { n: "Isaiah Thomas", g: 1.73, p: 60, o: 0 },
    { n: "Jonas Valanciunas", g: 1.48, p: 5, o: 0 },
    { n: "Chandler Parsons", g: 1.28, p: 38, o: 0 },
    { n: "Tobias Harris", g: 1.25, p: 19, o: 0 },
    { n: "Davis Bertans", g: 1.21, p: 42, o: 0 },
    { n: "Kenneth Faried", g: 1.03, p: 22, o: 0 },
    { n: "Reggie Jackson", g: 1.01, p: 24, o: 0 },
    { n: "Enes Kanter", g: 0.89, p: 3, o: 0 },
    { n: "Iman Shumpert", g: 0.36, p: 17, o: 0 },
    { n: "Markieff Morris", g: 0.33, p: 13, o: 0 },
    { n: "Tristan Thompson", g: 0.2, p: 4, o: 0 },
    { n: "Marcus Morris Sr.", g: 0.17, p: 14, o: 0 },
    { n: "Cory Joseph", g: -0.1, p: 29, o: 0 },
    { n: "Alec Burks", g: -0.19, p: 12, o: 0 },
    { n: "Bismack Biyombo", g: -1.19, p: 7, o: 1 },
  ],
  2012: [
    { n: "Anthony Davis", g: 5.25, p: 1, o: 0 },
    { n: "Damian Lillard", g: 4.42, p: 6, o: 0 },
    { n: "Draymond Green", g: 4.37, p: 35, o: 0 },
    { n: "Khris Middleton", g: 3.18, p: 39, o: 0 },
    { n: "Bradley Beal", g: 2.47, p: 3, o: 0 },
    { n: "Andre Drummond", g: 1.9, p: 9, o: 0 },
    { n: "Jae Crowder", g: 1.75, p: 34, o: 0 },
    { n: "Jared Sullinger", g: 1.16, p: 21, o: 0 },
    { n: "Michael Kidd-Gilchrist", g: 1.09, p: 2, o: 0 },
    { n: "Jeremy Lamb", g: 0.94, p: 12, o: 0 },
    { n: "Evan Fournier", g: 0.38, p: 20, o: 0 },
    { n: "Harrison Barnes", g: 0.27, p: 7, o: 0 },
    { n: "Dion Waiters", g: -0.61, p: 4, o: 0 },
    { n: "Tyler Zeller", g: -1.06, p: 17, o: 0 },
    { n: "Austin Rivers", g: -1.11, p: 10, o: 0 },
    { n: "Thomas Robinson", g: -1.78, p: 5, o: 0 },
  ],
  2013: [
    { n: "Giannis Antetokounmpo", g: 7.17, p: 15, o: 0 },
    { n: "Rudy Gobert", g: 5.28, p: 27, o: 0 },
    { n: "Otto Porter Jr.", g: 2.88, p: 3, o: 0 },
    { n: "Steven Adams", g: 2.69, p: 12, o: 0 },
    { n: "Robert Covington", g: 2.68, p: 99, o: 0 },
    { n: "Victor Oladipo", g: 2.65, p: 2, o: 0 },
    { n: "CJ McCollum", g: 2.11, p: 10, o: 0 },
    { n: "Cody Zeller", g: 1.61, p: 4, o: 0 },
    { n: "Kelly Olynyk", g: 1.27, p: 13, o: 0 },
    { n: "Nerlens Noel", g: 0.55, p: 6, o: 0 },
    { n: "Dennis Schroder", g: 0.04, p: 17, o: 0 },
    { n: "Alex Len", g: -0.49, p: 5, o: 0 },
    { n: "Trey Burke", g: -0.78, p: 9, o: 0 },
    { n: "Ben McLemore", g: -1.3, p: 7, o: 0 },
    { n: "Anthony Bennett", g: -2.25, p: 1, o: 0 },
  ],
  2014: [
    { n: "Nikola Jokic", g: 7.61, p: 41, o: 0 },
    { n: "Joel Embiid", g: 6.55, p: 3, o: 0 },
    { n: "Jusuf Nurkic", g: 2.68, p: 16, o: 0 },
    { n: "Clint Capela", g: 2.54, p: 25, o: 0 },
    { n: "Aaron Gordon", g: 2.11, p: 4, o: 0 },
    { n: "Marcus Smart", g: 2.09, p: 6, o: 0 },
    { n: "Spencer Dinwiddie", g: 1.4, p: 38, o: 0 },
    { n: "Julius Randle", g: 1.22, p: 7, o: 0 },
    { n: "Zach LaVine", g: 0.93, p: 13, o: 0 },
    { n: "Bogdan Bogdanovic", g: 0.76, p: 27, o: 0 },
    { n: "Andrew Wiggins", g: 0.39, p: 1, o: 0 },
    { n: "Dante Exum", g: -0.11, p: 5, o: 0 },
    { n: "Elfrid Payton", g: -0.23, p: 10, o: 0 },
    { n: "Noah Vonleh", g: -0.3, p: 9, o: 0 },
    { n: "Jabari Parker", g: -0.68, p: 2, o: 0 },
  ],
  2015: [
    { n: "Karl-Anthony Towns", g: 4.1, p: 1, o: 0 },
    { n: "Kristaps Porzingis", g: 3.72, p: 4, o: 0 },
    { n: "Devin Booker", g: 3.35, p: 13, o: 0 },
    { n: "Myles Turner", g: 2.16, p: 11, o: 0 },
    { n: "Kevon Looney", g: 1.86, p: 30, o: 0 },
    { n: "D'Angelo Russell", g: 1.25, p: 2, o: 0 },
    { n: "Willie Cauley-Stein", g: 0.76, p: 6, o: 0 },
    { n: "Justise Winslow", g: 0.34, p: 10, o: 0 },
    { n: "Frank Kaminsky", g: -0.41, p: 9, o: 0 },
    { n: "Stanley Johnson", g: -1.19, p: 8, o: 0 },
    { n: "Jahlil Okafor", g: -1.53, p: 3, o: 0 },
    { n: "Mario Hezonja", g: -1.65, p: 5, o: 0 },
    { n: "Emmanuel Mudiay", g: -2.48, p: 7, o: 0 },
  ],
  2016: [
    { n: "Fred VanVleet", g: 3.28, p: 99, o: 0 },
    { n: "Jamal Murray", g: 2.67, p: 7, o: 0 },
    { n: "Domantas Sabonis", g: 2.67, p: 11, o: 0 },
    { n: "Pascal Siakam", g: 2.47, p: 27, o: 0 },
    { n: "Jaylen Brown", g: 2.39, p: 3, o: 0 },
    { n: "Jakob Poeltl", g: 2.27, p: 9, o: 0 },
    { n: "Ivica Zubac", g: 2.23, p: 32, o: 0 },
    { n: "Ben Simmons", g: 1.95, p: 1, o: 0 },
    { n: "Dejounte Murray", g: 1.74, p: 29, o: 0 },
    { n: "Brandon Ingram", g: 1.7, p: 2, o: 0 },
    { n: "Buddy Hield", g: 0.38, p: 6, o: 0 },
    { n: "Kris Dunn", g: -0.26, p: 5, o: 0 },
    { n: "Thon Maker", g: -2.25, p: 10, o: 1 },
  ],
  2017: [
    { n: "Jayson Tatum", g: 5.42, p: 3, o: 0 },
    { n: "Donovan Mitchell", g: 3.94, p: 13, o: 0 },
    { n: "Derrick White", g: 3.28, p: 29, o: 0 },
    { n: "Bam Adebayo", g: 3.1, p: 14, o: 0 },
    { n: "Jarrett Allen", g: 3.01, p: 22, o: 0 },
    { n: "Jonathan Isaac", g: 2.52, p: 6, o: 0 },
    { n: "Lauri Markkanen", g: 2.39, p: 7, o: 0 },
    { n: "OG Anunoby", g: 2.26, p: 23, o: 0 },
    { n: "De'Aaron Fox", g: 2.2, p: 5, o: 0 },
    { n: "Lonzo Ball", g: 1.71, p: 2, o: 0 },
    { n: "Josh Hart", g: 1.19, p: 30, o: 0 },
    { n: "John Collins", g: 0.82, p: 19, o: 0 },
    { n: "Dennis Smith Jr.", g: 0.44, p: 9, o: 0 },
    { n: "Malik Monk", g: -0.03, p: 11, o: 0 },
    { n: "Markelle Fultz", g: -0.5, p: 1, o: 0 },
    { n: "Josh Jackson", g: -1.23, p: 4, o: 0 },
  ],
  2018: [
    { n: "Shai Gilgeous-Alexander", g: 6.33, p: 11, o: 0 },
    { n: "Luka Doncic", g: 5.8, p: 3, o: 0 },
    { n: "Jalen Brunson", g: 2.74, p: 33, o: 0 },
    { n: "Trae Young", g: 2.63, p: 5, o: 0 },
    { n: "Jaren Jackson Jr.", g: 2.59, p: 4, o: 0 },
    { n: "Michael Porter Jr.", g: 1.97, p: 14, o: 0 },
    { n: "Mikal Bridges", g: 1.91, p: 10, o: 0 },
    { n: "Wendell Carter Jr.", g: 1.61, p: 7, o: 0 },
    { n: "Deandre Ayton", g: 1.05, p: 1, o: 0 },
    { n: "Miles Bridges", g: 0.58, p: 12, o: 0 },
    { n: "Collin Sexton", g: -0.06, p: 8, o: 0 },
    { n: "Mo Bamba", g: -0.3, p: 6, o: 0 },
    { n: "Marvin Bagley III", g: -0.32, p: 2, o: 0 },
  ],
  2019: [
    { n: "Ja Morant", g: 3.01, p: 2, o: 0 },
    { n: "Darius Garland", g: 2.56, p: 5, o: 0 },
    { n: "Zion Williamson", g: 1.94, p: 1, o: 0 },
    { n: "Tyler Herro", g: 1.85, p: 13, o: 0 },
    { n: "Cameron Johnson", g: 1.4, p: 11, o: 0 },
    { n: "Brandon Clarke", g: 1.29, p: 21, o: 0 },
    { n: "Nic Claxton", g: 1.1, p: 31, o: 0 },
    { n: "Coby White", g: 0.29, p: 7, o: 0 },
    { n: "P.J. Washington", g: 0.17, p: 12, o: 0 },
    { n: "RJ Barrett", g: 0.11, p: 3, o: 0 },
    { n: "De'Andre Hunter", g: -0.15, p: 4, o: 0 },
    { n: "Jaxson Hayes", g: -0.39, p: 8, o: 0 },
    { n: "Rui Hachimura", g: -0.48, p: 9, o: 0 },
    { n: "Cam Reddish", g: -2.04, p: 10, o: 0 },
    { n: "Jarrett Culver", g: -2.25, p: 6, o: 0 },
  ],
  2020: [
    { n: "Tyrese Haliburton", g: 4.44, p: 12, o: 0 },
    { n: "Anthony Edwards", g: 4.03, p: 1, o: 0 },
    { n: "Tyrese Maxey", g: 3.1, p: 21, o: 0 },
    { n: "Desmond Bane", g: 2.73, p: 30, o: 0 },
    { n: "LaMelo Ball", g: 2.55, p: 3, o: 0 },
    { n: "Immanuel Quickley", g: 2.44, p: 25, o: 0 },
    { n: "Deni Avdija", g: 1.65, p: 9, o: 0 },
    { n: "Jaden McDaniels", g: 1.24, p: 28, o: 0 },
    { n: "Jalen Smith", g: 0.91, p: 10, o: 0 },
    { n: "Onyeka Okongwu", g: 0.76, p: 6, o: 0 },
    { n: "Obi Toppin", g: 0.47, p: 8, o: 0 },
    { n: "Isaac Okoro", g: 0.28, p: 5, o: 0 },
    { n: "Devin Vassell", g: -0.09, p: 11, o: 0 },
    { n: "Cole Anthony", g: -0.17, p: 15, o: 0 },
    { n: "Patrick Williams", g: -2.24, p: 4, o: 0 },
    { n: "Killian Hayes", g: -2.25, p: 7, o: 0 },
    { n: "James Wiseman", g: -3.81, p: 2, o: 0 },
  ],
  2021: [
    { n: "Evan Mobley", g: 3.82, p: 3, o: 0 },
    { n: "Cade Cunningham", g: 3.63, p: 1, o: 0 },
    { n: "Franz Wagner", g: 3.27, p: 8, o: 0 },
    { n: "Jalen Suggs", g: 2.65, p: 5, o: 0 },
    { n: "Scottie Barnes", g: 2.19, p: 4, o: 0 },
    { n: "Herbert Jones", g: 2.07, p: 35, o: 0 },
    { n: "Jalen Johnson", g: 1.96, p: 20, o: 0 },
    { n: "Austin Reaves", g: 1.68, p: 99, o: 0 },
    { n: "Alperen Sengun", g: 1.49, p: 16, o: 0 },
    { n: "Day'Ron Sharpe", g: 1.45, p: 29, o: 0 },
    { n: "Trey Murphy III", g: 1.1, p: 17, o: 0 },
    { n: "Josh Giddey", g: 0.83, p: 6, o: 0 },
    { n: "Moses Moody", g: 0.53, p: 14, o: 0 },
    { n: "Jonathan Kuminga", g: 0.29, p: 7, o: 0 },
    { n: "Jalen Green", g: -0.55, p: 2, o: 0 },
    { n: "Kai Jones", g: -1.8, p: 19, o: 1 },
    { n: "Josh Primo", g: -2.25, p: 12, o: 1 },
  ],
  2022: [
    { n: "Chet Holmgren", g: 4.18, p: 2, o: 0 },
    { n: "Jalen Williams", g: 3.09, p: 12, o: 0 },
    { n: "Tari Eason", g: 2.16, p: 17, o: 0 },
    { n: "Jalen Duren", g: 2.1, p: 13, o: 0 },
    { n: "Dyson Daniels", g: 2.06, p: 8, o: 0 },
    { n: "Walker Kessler", g: 1.6, p: 22, o: 0 },
    { n: "Paolo Banchero", g: 1.27, p: 1, o: 0 },
    { n: "Keegan Murray", g: 0.97, p: 4, o: 0 },
    { n: "Christian Braun", g: 0.86, p: 21, o: 0 },
    { n: "Nikola Jovic", g: 0.8, p: 27, o: 0 },
    { n: "Mark Williams", g: 0.48, p: 15, o: 0 },
    { n: "Jabari Smith Jr.", g: -0.04, p: 3, o: 0 },
    { n: "Jeremy Sochan", g: -0.69, p: 9, o: 0 },
    { n: "Shaedon Sharpe", g: -0.81, p: 7, o: 0 },
    { n: "Bennedict Mathurin", g: -1.87, p: 6, o: 0 },
    { n: "Jaden Ivey", g: -2.3, p: 5, o: 0 },
    { n: "AJ Griffin", g: -2.25, p: 16, o: 1 },
  ],
};

const DEFAULT_ALIASES = {
  giannis: "Giannis Antetokounmpo",
  luka: "Luka Doncic",
  chet: "Chet Holmgren",
  paolo: "Paolo Banchero",
  zion: "Zion Williamson",
  ja: "Ja Morant",
  lamelo: "LaMelo Ball",
  lonzo: "Lonzo Ball",
  trae: "Trae Young",
  shai: "Shai Gilgeous-Alexander",
  sga: "Shai Gilgeous-Alexander",
  kat: "Karl-Anthony Towns",
  kawhi: "Kawhi Leonard",
  kyrie: "Kyrie Irving",
  bam: "Bam Adebayo",
  scottie: "Scottie Barnes",
  cade: "Cade Cunningham",
  mobley: "Evan Mobley",
  franz: "Franz Wagner",
  sengun: "Alperen Sengun",
  ant: "Anthony Edwards",
  maxey: "Tyrese Maxey",
  herb: "Herbert Jones",
  kuminga: "Jonathan Kuminga",
  jabari: "Jabari Smith Jr.",
  jsj: "Jabari Smith Jr.",
  jwill: "Jalen Williams",
  jdub: "Jalen Williams",
};

const normalizeName = (name) => {
  return name
    .toLowerCase()
    .replace(/[.']/g, "")
    .replace(/-/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\bjr\b\.?/g, "")
    .replace(/\bsr\b\.?/g, "")
    .replace(/\biii\b/g, "")
    .replace(/\bii\b/g, "")
    .trim();
};

const findPlayer = (inputName, players, customMappings = {}) => {
  const normalized = normalizeName(inputName);
  const allAliases = { ...DEFAULT_ALIASES, ...customMappings };

  if (allAliases[normalized]) {
    const found = players.find(
      (p) => normalizeName(p.n) === normalizeName(allAliases[normalized])
    );
    if (found) return { player: found, confidence: "high", matchType: "alias" };
  }
  const exact = players.find((p) => normalizeName(p.n) === normalized);
  if (exact) return { player: exact, confidence: "high", matchType: "exact" };
  const inputLast = normalized.split(" ").pop();
  const lastMatches = players.filter(
    (p) => normalizeName(p.n).split(" ").pop() === inputLast
  );
  if (lastMatches.length === 1)
    return {
      player: lastMatches[0],
      confidence: "high",
      matchType: "lastName",
    };
  for (const p of players) {
    const pNorm = normalizeName(p.n);
    if (pNorm.includes(normalized) || normalized.includes(pNorm)) {
      return { player: p, confidence: "medium", matchType: "substring" };
    }
  }
  return null;
};

const gradeBoard = (boardNames, year, topN, missCount, customMappings) => {
  const players = REDRAFT_DATA[year];
  if (!players) return null;
  const rankedPlayers = players.map((p, i) => ({ ...p, r: i + 1 }));
  const matches = boardNames.map((name, idx) => {
    const match = findPlayer(name, rankedPlayers, customMappings);
    return {
      inputName: name,
      boardRank: idx + 1,
      ...(match || { player: null, confidence: null }),
    };
  });
  const matchedNames = new Set(
    matches.filter((m) => m.player).map((m) => m.player.n)
  );
  const topRedraft = rankedPlayers.filter((p) => p.r <= topN);
  const misses = topRedraft
    .filter((p) => !matchedNames.has(p.n) && !p.o)
    .sort((a, b) => b.g - a.g);
  const topMisses = misses.slice(0, missCount);
  const avgMissGRB =
    topMisses.length > 0
      ? topMisses.reduce((sum, p) => sum + p.g, 0) / topMisses.length
      : 0;
  return {
    score: avgMissGRB,
    matches,
    topMisses,
    matchRate: matches.filter((m) => m.player).length / matches.length,
  };
};

const ADMIN_PASSWORD = "grb2024";

export default function BigBoardGrader() {
  const [year, setYear] = useState(2022);
  const [boardText, setBoardText] = useState("");
  const [topN, setTopN] = useState(40);
  const [missCount, setMissCount] = useState(3);
  const [results, setResults] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [consensus, setConsensus] = useState({});
  const [customMappings, setCustomMappings] = useState({});
  const [showRedraft, setShowRedraft] = useState(false);
  const [submitterName, setSubmitterName] = useState("");
  const [proofUrl, setProofUrl] = useState("");
  const [proofDescription, setProofDescription] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [viewMode, setViewMode] = useState("submit");
  const [editingMapping, setEditingMapping] = useState({});

  useEffect(() => {
    const loadData = async () => {
      try {
        const stored = await window.storage?.get("board-submissions-v3");
        if (stored?.value) {
          const data = JSON.parse(stored.value);
          setSubmissions(data.submissions || []);
          setConsensus(data.consensus || {});
          setCustomMappings(data.customMappings || {});
        }
      } catch (e) {
        console.log("No stored data");
      }
    };
    loadData();
  }, []);

  const saveData = async (subs, cons, mappings) => {
    try {
      await window.storage?.set(
        "board-submissions-v3",
        JSON.stringify({
          submissions: subs,
          consensus: cons,
          customMappings: mappings,
        })
      );
    } catch (e) {
      console.log("Storage error");
    }
  };

  // Build consensus using only MATCHED players from approved submissions
  const buildConsensus = (subs, mappings) => {
    const approved = subs.filter((s) => s.status === "approved");
    const byYear = {};
    approved.forEach((sub) => {
      if (!byYear[sub.year]) byYear[sub.year] = [];
      byYear[sub.year].push(sub);
    });

    const newConsensus = {};
    Object.keys(byYear).forEach((yr) => {
      const yearSubs = byYear[yr];
      const players = REDRAFT_DATA[yr] || [];
      const rankedPlayers = players.map((p, i) => ({ ...p, r: i + 1 }));
      const playerRanks = {};

      yearSubs.forEach((sub) => {
        sub.board.forEach((name, idx) => {
          // Only include if it matches a known player
          const match = findPlayer(name, rankedPlayers, mappings);
          if (match && match.player) {
            const officialName = match.player.n;
            if (!playerRanks[officialName]) playerRanks[officialName] = [];
            playerRanks[officialName].push(idx + 1);
          }
        });
      });

      const avgRanks = Object.entries(playerRanks).map(([name, ranks]) => ({
        name,
        avgRank: ranks.reduce((a, b) => a + b, 0) / ranks.length,
        count: ranks.length,
      }));
      avgRanks.sort((a, b) => a.avgRank - b.avgRank);
      newConsensus[yr] = { rankings: avgRanks, count: yearSubs.length };
    });
    return newConsensus;
  };

  // Get unmatched names from a submission
  const getUnmatchedNames = (sub) => {
    const players = REDRAFT_DATA[sub.year] || [];
    const rankedPlayers = players.map((p, i) => ({ ...p, r: i + 1 }));
    return sub.board
      .filter((name) => !findPlayer(name, rankedPlayers, customMappings))
      .map((name, idx) => ({
        name,
        rank: sub.board.indexOf(name) + 1,
      }));
  };

  const handleGrade = () => {
    const boardNames = boardText
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l);
    if (boardNames.length === 0) return;
    setResults(gradeBoard(boardNames, year, topN, missCount, customMappings));
  };

  const handleSubmit = () => {
    const boardNames = boardText
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l);
    if (!boardNames.length) return;
    if (!proofUrl && !proofDescription) {
      alert("Please provide proof of pre-draft publication.");
      return;
    }
    if (!submitterName) {
      alert("Please enter your name or handle.");
      return;
    }

    const newSub = {
      id: Date.now(),
      year,
      board: boardNames, // Store original names
      submitter: submitterName,
      proofUrl: proofUrl || null,
      proofDescription: proofDescription || null,
      timestamp: new Date().toISOString(),
      score: results?.score,
      status: "pending",
      reviewedAt: null,
    };
    const newSubs = [...submissions, newSub];
    setSubmissions(newSubs);
    saveData(newSubs, consensus, customMappings);
    alert(
      "Board submitted! It will be reviewed before being added to the official consensus."
    );
    setProofUrl("");
    setProofDescription("");
  };

  const handleApprove = (id) => {
    const newSubs = submissions.map((s) =>
      s.id === id
        ? { ...s, status: "approved", reviewedAt: new Date().toISOString() }
        : s
    );
    const newCons = buildConsensus(newSubs, customMappings);
    setSubmissions(newSubs);
    setConsensus(newCons);
    saveData(newSubs, newCons, customMappings);
  };

  const handleReject = (id) => {
    const reason = prompt("Rejection reason (optional):");
    const newSubs = submissions.map((s) =>
      s.id === id
        ? {
            ...s,
            status: "rejected",
            reviewedAt: new Date().toISOString(),
            reviewNotes: reason,
          }
        : s
    );
    setSubmissions(newSubs);
    saveData(newSubs, consensus, customMappings);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete permanently?")) return;
    const newSubs = submissions.filter((s) => s.id !== id);
    const newCons = buildConsensus(newSubs, customMappings);
    setSubmissions(newSubs);
    setConsensus(newCons);
    saveData(newSubs, newCons, customMappings);
  };

  const handleAddMapping = (originalName, mappedTo) => {
    if (!mappedTo.trim()) return;
    const newMappings = {
      ...customMappings,
      [normalizeName(originalName)]: mappedTo.trim(),
    };
    setCustomMappings(newMappings);
    // Rebuild consensus with new mapping
    const newCons = buildConsensus(submissions, newMappings);
    setConsensus(newCons);
    saveData(submissions, newCons, newMappings);
    setEditingMapping({});
  };

  const handleRemoveMapping = (key) => {
    const newMappings = { ...customMappings };
    delete newMappings[key];
    setCustomMappings(newMappings);
    const newCons = buildConsensus(submissions, newMappings);
    setConsensus(newCons);
    saveData(submissions, newCons, newMappings);
  };

  const getScoreColor = (score) =>
    score >= 3
      ? "#22c55e"
      : score >= 2
      ? "#84cc16"
      : score >= 1
      ? "#eab308"
      : score >= 0
      ? "#f97316"
      : "#ef4444";

  const years = Object.keys(REDRAFT_DATA)
    .map(Number)
    .sort((a, b) => b - a);
  const hasRedraft = !!REDRAFT_DATA[year];
  const yearConsensus = consensus[year];
  const pending = submissions.filter((s) => s.status === "pending");
  const approved = submissions.filter((s) => s.status === "approved");

  // Get all unmatched names across pending submissions
  const allUnmatched = pending.flatMap((sub) =>
    getUnmatchedNames(sub).map((u) => ({
      ...u,
      subId: sub.id,
      submitter: sub.submitter,
    }))
  );

  // Get player names for dropdown
  const getPlayerOptions = (yr) => {
    const players = REDRAFT_DATA[yr] || [];
    return players.map((p) => p.n).sort();
  };

  return (
    <div style={styles.container}>
      <div style={styles.innerContainer}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Big Board Grader</h1>
            <p style={styles.subtitle}>
              Grade draft boards against GRB redraft • Submit to official
              consensus
            </p>
          </div>
          <button
            style={styles.adminBtn}
            onClick={() => setShowAdminPanel(!showAdminPanel)}
          >
            {isAdmin ? "🔓 Admin" : "🔒"}
          </button>
        </div>

        {showAdminPanel && (
          <div style={styles.adminPanel}>
            {!isAdmin ? (
              <div style={{ display: "flex", gap: "8px" }}>
                <input
                  type="password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder="Admin password"
                  style={{ ...styles.input, flex: 1 }}
                  onKeyPress={(e) =>
                    e.key === "Enter" &&
                    (adminPassword === ADMIN_PASSWORD
                      ? setIsAdmin(true)
                      : alert("Invalid"))
                  }
                />
                <button
                  onClick={() =>
                    adminPassword === ADMIN_PASSWORD
                      ? setIsAdmin(true)
                      : alert("Invalid")
                  }
                  style={{
                    ...styles.btnPrimary,
                    flex: "none",
                    padding: "10px 20px",
                  }}
                >
                  Login
                </button>
              </div>
            ) : (
              <div>
                <div style={styles.adminHeader}>
                  <span style={styles.adminTitle}>Admin Panel</span>
                  <button
                    style={styles.linkBtn}
                    onClick={() => setIsAdmin(false)}
                  >
                    Logout
                  </button>
                </div>
                <div style={styles.tabRow}>
                  <button
                    onClick={() => setViewMode("pending")}
                    style={{
                      ...styles.tab,
                      backgroundColor:
                        viewMode === "pending" ? "#ca8a04" : "#374151",
                      color: "white",
                    }}
                  >
                    Pending ({pending.length})
                  </button>
                  <button
                    onClick={() => setViewMode("unmatched")}
                    style={{
                      ...styles.tab,
                      backgroundColor:
                        viewMode === "unmatched" ? "#dc2626" : "#374151",
                      color: "white",
                    }}
                  >
                    Unmatched ({allUnmatched.length})
                  </button>
                  <button
                    onClick={() => setViewMode("mappings")}
                    style={{
                      ...styles.tab,
                      backgroundColor:
                        viewMode === "mappings" ? "#7c3aed" : "#374151",
                      color: "white",
                    }}
                  >
                    Mappings ({Object.keys(customMappings).length})
                  </button>
                  <button
                    onClick={() => setViewMode("approved")}
                    style={{
                      ...styles.tab,
                      backgroundColor:
                        viewMode === "approved" ? "#16a34a" : "#374151",
                      color: "white",
                    }}
                  >
                    Approved ({approved.length})
                  </button>
                  <button
                    onClick={() => setViewMode("submit")}
                    style={{
                      ...styles.tab,
                      backgroundColor:
                        viewMode === "submit" ? "#2563eb" : "#374151",
                      color: "white",
                    }}
                  >
                    Submit
                  </button>
                </div>

                {viewMode === "pending" && (
                  <div style={{ maxHeight: "400px", overflowY: "auto" }}>
                    {pending.length === 0 ? (
                      <p style={{ color: "#6b7280" }}>No pending submissions</p>
                    ) : (
                      pending.map((sub) => {
                        const unmatched = getUnmatchedNames(sub);
                        const matchedCount =
                          sub.board.length - unmatched.length;
                        return (
                          <div key={sub.id} style={styles.pendingCard}>
                            <div style={{ marginBottom: "8px" }}>
                              <strong>{sub.submitter}</strong>
                              <span
                                style={{ color: "#9ca3af", marginLeft: "8px" }}
                              >
                                {sub.year}
                              </span>
                              <span
                                style={{
                                  color: "#6b7280",
                                  fontSize: "12px",
                                  marginLeft: "8px",
                                }}
                              >
                                {new Date(sub.timestamp).toLocaleDateString()}
                              </span>
                              {sub.score !== undefined && (
                                <span
                                  style={{
                                    marginLeft: "8px",
                                    fontFamily: "monospace",
                                    color: getScoreColor(sub.score),
                                  }}
                                >
                                  {sub.score.toFixed(2)}
                                </span>
                              )}
                            </div>
                            <div
                              style={{ fontSize: "12px", marginBottom: "8px" }}
                            >
                              <span style={{ color: "#4ade80" }}>
                                ✓ {matchedCount} matched
                              </span>
                              {unmatched.length > 0 && (
                                <span
                                  style={{
                                    color: "#fbbf24",
                                    marginLeft: "12px",
                                  }}
                                >
                                  ⚠ {unmatched.length} unmatched (excluded)
                                </span>
                              )}
                            </div>
                            <div
                              style={{
                                backgroundColor: "#1f2937",
                                borderRadius: "4px",
                                padding: "8px",
                                marginBottom: "8px",
                              }}
                            >
                              <p
                                style={{
                                  fontSize: "12px",
                                  color: "#9ca3af",
                                  margin: "0 0 4px 0",
                                }}
                              >
                                📋 Proof:
                              </p>
                              {sub.proofUrl && (
                                <a
                                  href={sub.proofUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  style={{
                                    color: "#60a5fa",
                                    fontSize: "14px",
                                    wordBreak: "break-all",
                                  }}
                                >
                                  {sub.proofUrl}
                                </a>
                              )}
                              {sub.proofDescription && (
                                <p
                                  style={{
                                    color: "#d1d5db",
                                    fontSize: "14px",
                                    margin: "4px 0 0 0",
                                  }}
                                >
                                  {sub.proofDescription}
                                </p>
                              )}
                            </div>
                            {unmatched.length > 0 && (
                              <div
                                style={{
                                  backgroundColor: "#451a03",
                                  borderRadius: "4px",
                                  padding: "8px",
                                  marginBottom: "8px",
                                }}
                              >
                                <p
                                  style={{
                                    fontSize: "12px",
                                    color: "#fbbf24",
                                    margin: "0 0 4px 0",
                                  }}
                                >
                                  Unmatched (will be excluded):
                                </p>
                                <p
                                  style={{
                                    fontSize: "12px",
                                    color: "#fcd34d",
                                    margin: 0,
                                  }}
                                >
                                  {unmatched
                                    .map((u) => `#${u.rank}: ${u.name}`)
                                    .join(", ")}
                                </p>
                              </div>
                            )}
                            <details style={{ marginBottom: "8px" }}>
                              <summary
                                style={{
                                  fontSize: "12px",
                                  color: "#9ca3af",
                                  cursor: "pointer",
                                }}
                              >
                                View full board ({sub.board.length} players)
                              </summary>
                              <div
                                style={{
                                  marginTop: "4px",
                                  fontSize: "12px",
                                  maxHeight: "120px",
                                  overflowY: "auto",
                                }}
                              >
                                {sub.board.map((name, i) => {
                                  const players = REDRAFT_DATA[sub.year] || [];
                                  const match = findPlayer(
                                    name,
                                    players.map((p, j) => ({ ...p, r: j + 1 })),
                                    customMappings
                                  );
                                  return (
                                    <div
                                      key={i}
                                      style={{
                                        color: match ? "#d1d5db" : "#fbbf24",
                                      }}
                                    >
                                      {i + 1}. {name}{" "}
                                      {match
                                        ? `→ ${match.player.n}`
                                        : "(unmatched)"}
                                    </div>
                                  );
                                })}
                              </div>
                            </details>
                            <div>
                              <button
                                onClick={() => handleApprove(sub.id)}
                                style={{
                                  ...styles.smallBtn,
                                  backgroundColor: "#16a34a",
                                  color: "white",
                                }}
                              >
                                ✓ Approve
                              </button>
                              <button
                                onClick={() => handleReject(sub.id)}
                                style={{
                                  ...styles.smallBtn,
                                  backgroundColor: "#dc2626",
                                  color: "white",
                                }}
                              >
                                ✗ Reject
                              </button>
                              <button
                                onClick={() => handleDelete(sub.id)}
                                style={{
                                  ...styles.smallBtn,
                                  backgroundColor: "#4b5563",
                                  color: "white",
                                }}
                              >
                                🗑
                              </button>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                )}

                {viewMode === "unmatched" && (
                  <div style={{ maxHeight: "400px", overflowY: "auto" }}>
                    <p
                      style={{
                        fontSize: "12px",
                        color: "#9ca3af",
                        marginBottom: "12px",
                      }}
                    >
                      Map unmatched names to official player names. These
                      mappings will be saved and applied to all submissions.
                    </p>
                    {allUnmatched.length === 0 ? (
                      <p style={{ color: "#6b7280" }}>No unmatched names</p>
                    ) : (
                      allUnmatched.map((u, i) => (
                        <div key={i} style={styles.unmatchedRow}>
                          <span style={{ color: "#fcd34d", minWidth: "150px" }}>
                            "{u.name}"
                          </span>
                          <span style={{ color: "#6b7280", fontSize: "12px" }}>
                            from {u.submitter}
                          </span>
                          <span style={{ color: "#6b7280" }}>→</span>
                          <select
                            style={{
                              ...styles.mappingInput,
                              maxWidth: "200px",
                            }}
                            value={editingMapping[u.name] || ""}
                            onChange={(e) =>
                              setEditingMapping({
                                ...editingMapping,
                                [u.name]: e.target.value,
                              })
                            }
                          >
                            <option value="">Select player...</option>
                            {getPlayerOptions(
                              pending.find((s) => s.id === u.subId)?.year ||
                                2022
                            ).map((p) => (
                              <option key={p} value={p}>
                                {p}
                              </option>
                            ))}
                          </select>
                          <button
                            onClick={() =>
                              handleAddMapping(u.name, editingMapping[u.name])
                            }
                            disabled={!editingMapping[u.name]}
                            style={{
                              ...styles.smallBtn,
                              backgroundColor: editingMapping[u.name]
                                ? "#16a34a"
                                : "#374151",
                              color: "white",
                              marginRight: 0,
                            }}
                          >
                            Save
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {viewMode === "mappings" && (
                  <div style={{ maxHeight: "400px", overflowY: "auto" }}>
                    <p
                      style={{
                        fontSize: "12px",
                        color: "#9ca3af",
                        marginBottom: "12px",
                      }}
                    >
                      Custom name mappings (in addition to built-in aliases).
                    </p>
                    {Object.keys(customMappings).length === 0 ? (
                      <p style={{ color: "#6b7280" }}>No custom mappings yet</p>
                    ) : (
                      Object.entries(customMappings).map(([key, value]) => (
                        <div
                          key={key}
                          style={{
                            ...styles.unmatchedRow,
                            backgroundColor: "#1e1b4b",
                          }}
                        >
                          <span style={{ color: "#a5b4fc" }}>"{key}"</span>
                          <span style={{ color: "#6b7280" }}>→</span>
                          <span style={{ color: "#c4b5fd", flex: 1 }}>
                            {value}
                          </span>
                          <button
                            onClick={() => handleRemoveMapping(key)}
                            style={{
                              ...styles.smallBtn,
                              backgroundColor: "#dc2626",
                              color: "white",
                              marginRight: 0,
                            }}
                          >
                            Remove
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {viewMode === "approved" && (
                  <div style={{ maxHeight: "400px", overflowY: "auto" }}>
                    {approved.length === 0 ? (
                      <p style={{ color: "#6b7280" }}>
                        No approved submissions
                      </p>
                    ) : (
                      approved.map((sub) => (
                        <div
                          key={sub.id}
                          style={{
                            ...styles.pendingCard,
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <div>
                            <strong style={{ fontSize: "14px" }}>
                              {sub.submitter}
                            </strong>
                            <span
                              style={{
                                color: "#9ca3af",
                                fontSize: "14px",
                                marginLeft: "8px",
                              }}
                            >
                              {sub.year}
                            </span>
                            {sub.score !== undefined && (
                              <span
                                style={{
                                  marginLeft: "8px",
                                  fontFamily: "monospace",
                                  fontSize: "14px",
                                  color: getScoreColor(sub.score),
                                }}
                              >
                                {sub.score.toFixed(2)}
                              </span>
                            )}
                          </div>
                          <button
                            onClick={() => handleDelete(sub.id)}
                            style={{
                              background: "none",
                              border: "none",
                              color: "#6b7280",
                              cursor: "pointer",
                            }}
                          >
                            🗑
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {(!isAdmin || viewMode === "submit") && (
          <>
            <div style={styles.gridRow}>
              <div>
                <label style={styles.label}>Draft Year</label>
                <select
                  value={year}
                  onChange={(e) => {
                    setYear(Number(e.target.value));
                    setResults(null);
                  }}
                  style={styles.select}
                >
                  {[2025, 2024, 2023, ...years].map((y) => (
                    <option key={y} value={y}>
                      {y} {!REDRAFT_DATA[y] && "(no redraft)"}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label style={styles.label}>Top N</label>
                <input
                  type="number"
                  value={topN}
                  onChange={(e) => setTopN(Number(e.target.value))}
                  style={styles.input}
                />
              </div>
              <div>
                <label style={styles.label}>Misses to Avg</label>
                <input
                  type="number"
                  value={missCount}
                  onChange={(e) => setMissCount(Number(e.target.value))}
                  style={styles.input}
                />
              </div>
              <div>
                <label style={styles.label}>Your Name / Handle *</label>
                <input
                  type="text"
                  value={submitterName}
                  onChange={(e) => setSubmitterName(e.target.value)}
                  placeholder="@yourhandle"
                  style={styles.input}
                />
              </div>
            </div>

            <div style={styles.proofBox}>
              <h3 style={styles.proofTitle}>
                📋 Proof of Pre-Draft Publication *
              </h3>
              <p style={styles.proofDesc}>
                Required for official consensus. Link to tweet, article, Patreon
                post, etc.
              </p>
              <input
                type="url"
                value={proofUrl}
                onChange={(e) => setProofUrl(e.target.value)}
                placeholder="https://twitter.com/..."
                style={{
                  ...styles.input,
                  backgroundColor: "#374151",
                  borderColor: "#4b5563",
                }}
              />
              <textarea
                value={proofDescription}
                onChange={(e) => setProofDescription(e.target.value)}
                placeholder="Or describe: 'Published in my Patreon on June 20, 2022'"
                style={styles.proofTextarea}
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label style={styles.label}>
                Your Big Board (one player per line)
              </label>
              <textarea
                value={boardText}
                onChange={(e) => setBoardText(e.target.value)}
                placeholder={
                  "Chet Holmgren\nPaolo Banchero\nJabari Smith Jr.\nJaden Ivey\n..."
                }
                style={styles.textarea}
              />
            </div>

            <div style={styles.buttonRow}>
              <button onClick={handleGrade} style={styles.btnPrimary}>
                {hasRedraft ? "Grade Board" : "Check Names"}
              </button>
              <button
                onClick={handleSubmit}
                disabled={!results}
                style={results ? styles.btnSuccess : styles.btnDisabled}
              >
                Submit for Review
              </button>
            </div>

            {results && (
              <div>
                {hasRedraft && (
                  <div style={styles.scoreBox}>
                    <p
                      style={{
                        ...styles.scoreNum,
                        color: getScoreColor(results.score),
                      }}
                    >
                      {results.score.toFixed(2)}
                    </p>
                    <p style={styles.scoreLabel}>
                      Avg GRB of top {missCount} misses • Higher = better
                    </p>
                    <p
                      style={{
                        color: "#6b7280",
                        fontSize: "12px",
                        marginTop: "4px",
                      }}
                    >
                      {Math.round(results.matchRate * 100)}% matched
                    </p>
                  </div>
                )}
                {hasRedraft && results.topMisses.length > 0 && (
                  <div style={styles.card}>
                    <h2 style={styles.cardTitle}>Biggest Misses</h2>
                    {results.topMisses.map((p, i) => (
                      <div key={i} style={styles.missRow}>
                        <span>
                          <span
                            style={{ color: "#9ca3af", marginRight: "8px" }}
                          >
                            #{p.r}
                          </span>
                          {p.n}
                        </span>
                        <span style={styles.missGrb}>{p.g.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                )}
                {results.matches.filter((m) => !m.player).length > 0 && (
                  <div style={styles.card}>
                    <h2 style={{ ...styles.cardTitle, color: "#facc15" }}>
                      Unmatched Names (excluded from consensus)
                    </h2>
                    <p style={styles.warningText}>
                      {results.matches
                        .filter((m) => !m.player)
                        .map((m) => `#${m.boardRank}: ${m.inputName}`)
                        .join(", ")}
                    </p>
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {yearConsensus && yearConsensus.count > 0 && (
          <div style={{ ...styles.card, marginTop: "32px" }}>
            <h2 style={{ ...styles.cardTitle, color: "#4ade80" }}>
              ✓ Official {year} Consensus
            </h2>
            <p
              style={{
                color: "#9ca3af",
                fontSize: "12px",
                marginBottom: "12px",
              }}
            >
              {yearConsensus.count} verified board
              {yearConsensus.count !== 1 ? "s" : ""}
            </p>
            <div style={{ maxHeight: "260px", overflowY: "auto" }}>
              {yearConsensus.rankings.slice(0, 30).map((p, i) => (
                <div key={i} style={styles.consensusRow}>
                  <span>
                    <span style={{ color: "#9ca3af", marginRight: "8px" }}>
                      {i + 1}.
                    </span>
                    {p.name}
                  </span>
                  <span style={{ color: "#9ca3af", fontSize: "12px" }}>
                    avg: {p.avgRank.toFixed(1)} ({p.count})
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {hasRedraft && (
          <div style={{ marginTop: "32px" }}>
            <button
              style={styles.linkBtn}
              onClick={() => setShowRedraft(!showRedraft)}
            >
              {showRedraft ? "Hide" : "Show"} {year} Redraft
            </button>
            {showRedraft && (
              <div
                style={{
                  ...styles.card,
                  marginTop: "8px",
                  maxHeight: "400px",
                  overflowY: "auto",
                }}
              >
                {REDRAFT_DATA[year].slice(0, topN).map((p, i) => (
                  <div
                    key={i}
                    style={{
                      ...styles.consensusRow,
                      color: p.o ? "#facc15" : "inherit",
                    }}
                  >
                    <span>
                      {i + 1}. {p.n} {p.o ? "⚠️" : ""}
                    </span>
                    <span style={{ color: "#9ca3af", fontFamily: "monospace" }}>
                      {p.g.toFixed(2)} (#{p.p})
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <p style={styles.footer}>GRB Redraft Rankings by Misha Gribanov</p>
      </div>
    </div>
  );
}
