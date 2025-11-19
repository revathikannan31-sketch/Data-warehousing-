import { Experiment, Dataset } from '../types';

export const IRIS_CSV = `sepallength,sepalwidth,petallength,petalwidth,class
5.1,3.5,1.4,0.2,Iris-setosa
4.9,3.0,1.4,0.2,Iris-setosa
4.7,3.2,1.3,0.2,Iris-setosa
4.6,3.1,1.5,0.2,Iris-setosa
5.0,3.6,1.4,0.2,Iris-setosa
5.4,3.9,1.7,0.4,Iris-setosa
4.6,3.4,1.4,0.3,Iris-setosa
5.0,3.4,1.5,0.2,Iris-setosa
4.4,2.9,1.4,0.2,Iris-setosa
4.9,3.1,1.5,0.1,Iris-setosa
7.0,3.2,4.7,1.4,Iris-versicolor
6.4,3.2,4.5,1.5,Iris-versicolor
6.9,3.1,4.9,1.5,Iris-versicolor
5.5,2.3,4.0,1.3,Iris-versicolor
6.5,2.8,4.6,1.5,Iris-versicolor
5.7,2.8,4.5,1.3,Iris-versicolor
6.3,3.3,6.0,2.5,Iris-virginica
5.8,2.7,5.1,1.9,Iris-virginica
7.1,3.0,5.9,2.1,Iris-virginica
6.3,2.9,5.6,1.8,Iris-virginica`;

export const IRIS_ARFF = `@RELATION iris

@ATTRIBUTE sepallength  NUMERIC
@ATTRIBUTE sepalwidth   NUMERIC
@ATTRIBUTE petallength  NUMERIC
@ATTRIBUTE petalwidth   NUMERIC
@ATTRIBUTE class        {Iris-setosa,Iris-versicolor,Iris-virginica}

@DATA
5.1,3.5,1.4,0.2,Iris-setosa
4.9,3.0,1.4,0.2,Iris-setosa
4.7,3.2,1.3,0.2,Iris-setosa
4.6,3.1,1.5,0.2,Iris-setosa
5.0,3.6,1.4,0.2,Iris-setosa
5.4,3.9,1.7,0.4,Iris-setosa
4.6,3.4,1.4,0.3,Iris-setosa
5.0,3.4,1.5,0.2,Iris-setosa
4.4,2.9,1.4,0.2,Iris-setosa
4.9,3.1,1.5,0.1,Iris-setosa
7.0,3.2,4.7,1.4,Iris-versicolor
6.4,3.2,4.5,1.5,Iris-versicolor
6.9,3.1,4.9,1.5,Iris-versicolor
5.5,2.3,4.0,1.3,Iris-versicolor
6.5,2.8,4.6,1.5,Iris-versicolor
5.7,2.8,4.5,1.3,Iris-versicolor
6.3,3.3,6.0,2.5,Iris-virginica
5.8,2.7,5.1,1.9,Iris-virginica
7.1,3.0,5.9,2.1,Iris-virginica
6.3,2.9,5.6,1.8,Iris-virginica`;

export const DIABETES_CSV = `preg,plas,pres,skin,insu,mass,pedi,age,class
6,148,72,35,0,33.6,0.627,50,tested_positive
1,85,66,29,0,26.6,0.351,31,tested_negative
8,183,64,0,0,23.3,0.672,32,tested_positive
1,89,66,23,94,28.1,0.167,21,tested_negative
0,137,40,35,168,43.1,2.288,33,tested_positive
5,116,74,0,0,25.6,0.201,30,tested_negative
3,78,50,32,88,31.0,0.248,26,tested_positive
10,115,0,0,0,35.3,0.134,29,tested_negative
2,197,70,45,543,30.5,0.158,53,tested_positive
8,125,96,0,0,0.0,0.232,54,tested_positive
4,110,92,0,0,37.6,0.191,30,tested_negative
10,168,74,0,0,38.0,0.537,34,tested_positive
10,139,80,0,0,27.1,1.441,57,tested_negative
1,189,60,23,846,30.1,0.398,59,tested_positive
5,166,72,19,175,25.8,0.587,51,tested_positive
7,100,0,0,0,30.0,0.484,32,tested_positive
0,118,84,47,230,45.8,0.551,31,tested_positive
7,107,74,0,0,29.6,0.254,31,tested_positive
1,103,30,38,83,43.3,0.183,33,tested_negative
1,115,70,30,96,34.6,0.529,32,tested_positive
3,126,88,41,235,39.3,0.704,27,tested_negative
8,99,84,0,0,35.4,0.388,50,tested_negative
7,196,90,0,0,39.8,0.451,41,tested_positive
9,119,80,35,0,29.0,0.263,29,tested_positive
11,143,94,33,146,36.6,0.254,51,tested_positive
10,125,70,26,115,31.1,0.205,41,tested_positive
7,147,76,0,0,39.4,0.257,43,tested_positive
1,97,66,15,140,23.2,0.487,22,tested_negative
13,145,82,19,110,22.2,0.245,57,tested_negative
5,117,92,0,0,34.1,0.337,38,tested_negative`;

export const DIABETES_ARFF = `@RELATION diabetes

@ATTRIBUTE preg   REAL
@ATTRIBUTE plas   REAL
@ATTRIBUTE pres   REAL
@ATTRIBUTE skin   REAL
@ATTRIBUTE insu   REAL
@ATTRIBUTE mass   REAL
@ATTRIBUTE pedi   REAL
@ATTRIBUTE age    REAL
@ATTRIBUTE class  {tested_negative,tested_positive}

@DATA
6,148,72,35,0,33.6,0.627,50,tested_positive
1,85,66,29,0,26.6,0.351,31,tested_negative
8,183,64,0,0,23.3,0.672,32,tested_positive
1,89,66,23,94,28.1,0.167,21,tested_negative
0,137,40,35,168,43.1,2.288,33,tested_positive
5,116,74,0,0,25.6,0.201,30,tested_negative
3,78,50,32,88,31.0,0.248,26,tested_positive
10,115,0,0,0,35.3,0.134,29,tested_negative
2,197,70,45,543,30.5,0.158,53,tested_positive
8,125,96,0,0,0.0,0.232,54,tested_positive
4,110,92,0,0,37.6,0.191,30,tested_negative
10,168,74,0,0,38.0,0.537,34,tested_positive
10,139,80,0,0,27.1,1.441,57,tested_negative
1,189,60,23,846,30.1,0.398,59,tested_positive
5,166,72,19,175,25.8,0.587,51,tested_positive
7,100,0,0,0,30.0,0.484,32,tested_positive
0,118,84,47,230,45.8,0.551,31,tested_positive
7,107,74,0,0,29.6,0.254,31,tested_positive
1,103,30,38,83,43.3,0.183,33,tested_negative
1,115,70,30,96,34.6,0.529,32,tested_positive
3,126,88,41,235,39.3,0.704,27,tested_negative
8,99,84,0,0,35.4,0.388,50,tested_negative
7,196,90,0,0,39.8,0.451,41,tested_positive
9,119,80,35,0,29.0,0.263,29,tested_positive
11,143,94,33,146,36.6,0.254,51,tested_positive
10,125,70,26,115,31.1,0.205,41,tested_positive
7,147,76,0,0,39.4,0.257,43,tested_positive
1,97,66,15,140,23.2,0.487,22,tested_negative
13,145,82,19,110,22.2,0.245,57,tested_negative
5,117,92,0,0,34.1,0.337,38,tested_negative`;

export const TRANSACTION_CSV = `transaction_id,product_id,quantity,price,timestamp
1001,P001,2,15.50,2023-10-01 10:00:01
1002,P005,1,120.00,2023-10-01 10:05:22
1003,P001,5,15.50,2023-10-01 10:15:00
1004,P002,1,45.00,2023-10-01 10:20:11
1005,P003,3,10.00,2023-10-01 10:25:30
1006,P001,1,15.50,2023-10-01 10:30:45
1007,P004,2,25.00,2023-10-01 10:35:10
1008,P005,1,120.00,2023-10-01 10:40:55
1009,P002,4,45.00,2023-10-01 10:45:00
1010,P001,2,15.50,2023-10-01 10:50:20
1011,P003,5,10.00,2023-10-01 10:55:15
1012,P004,1,25.00,2023-10-01 11:00:05
1013,P005,2,120.00,2023-10-01 11:05:40
1014,P001,3,15.50,2023-10-01 11:10:30
1015,P002,2,45.00,2023-10-01 11:15:50
1016,P003,1,10.00,2023-10-01 11:20:10
1017,P004,3,25.00,2023-10-01 11:25:25
1018,P005,1,120.00,2023-10-01 11:30:00
1019,P001,4,15.50,2023-10-01 11:35:45
1020,P002,1,45.00,2023-10-01 11:40:20
1021,P003,2,10.00,2023-10-01 11:45:10
1022,P004,4,25.00,2023-10-01 11:50:55
1023,P005,1,120.00,2023-10-01 11:55:30
1024,P001,2,15.50,2023-10-01 12:00:05
1025,P002,3,45.00,2023-10-01 12:05:40
1026,P003,5,10.00,2023-10-01 12:10:20
1027,P004,1,25.00,2023-10-01 12:15:15
1028,P005,2,120.00,2023-10-01 12:20:50
1029,P001,1,15.50,2023-10-01 12:25:35
1030,P002,2,45.00,2023-10-01 12:30:00
1031,P003,3,10.00,2023-10-01 12:35:25
1032,P004,2,25.00,2023-10-01 12:40:10
1033,P005,1,120.00,2023-10-01 12:45:45
1034,P001,5,15.50,2023-10-01 12:50:30
1035,P002,1,45.00,2023-10-01 12:55:05
1036,P003,2,10.00,2023-10-01 13:00:55
1037,P004,3,25.00,2023-10-01 13:05:40
1038,P005,1,120.00,2023-10-01 13:10:15
1039,P001,4,15.50,2023-10-01 13:15:50
1040,P002,1,45.00,2023-10-01 13:20:25
1041,P003,5,10.00,2023-10-01 13:25:00
1042,P004,1,25.00,2023-10-01 13:30:35
1043,P005,2,120.00,2023-10-01 13:35:10
1044,P001,3,15.50,2023-10-01 13:40:45
1045,P002,2,45.00,2023-10-01 13:45:20
1046,P003,1,10.00,2023-10-01 13:50:00
1047,P004,4,25.00,2023-10-01 13:55:35
1048,P005,1,120.00,2023-10-01 14:00:15
1049,P001,2,15.50,2023-10-01 14:05:50
1050,P002,3,45.00,2023-10-01 14:10:25`;

export const experiments: Experiment[] = [
  {
    id: 1,
    title: "Data Exploration & Integration",
    category: "ETL",
    objective: "To perform data exploration and data integration on a dataset using WEKA tool.",
    tools: "WEKA 3.8+, Iris Dataset",
    procedure: [
      "Open WEKA GUI Chooser and select 'Explorer'.",
      "Click 'Open file' and load 'iris_small.arff'.",
      "View the attributes (sepallength, sepalwidth, etc.) in the 'Preprocess' tab.",
      "Click on individual attributes to see the distribution histogram.",
      "Note the Min, Max, Mean, and StdDev values for numeric attributes.",
      "To integrate: Open a second dataset (if available) using 'Merge' in SimpleCLI or append data manually in ARFF."
    ],
    datasets: [
      { name: "iris_small.csv", type: "CSV", content: IRIS_CSV },
      { name: "iris_small.arff", type: "ARFF", content: IRIS_ARFF }
    ]
  },
  {
    id: 2,
    title: "Data Validation",
    category: "ETL",
    objective: "To perform data validation and cleaning on a dataset containing missing or inconsistent values.",
    tools: "WEKA 3.8+, Diabetes Dataset (Synthetic)",
    procedure: [
      "Load 'diabetes_small.arff' in WEKA Explorer.",
      "Analyze attributes for 'Zero' values which might indicate missing data (e.g., Plasma glucose = 0).",
      "Use the 'Filter' panel: Choose 'filters.unsupervised.attribute.ReplaceMissingValues'.",
      "Click 'Apply' to impute missing values with mean/mode.",
      "Visualize the class distribution to check for imbalance."
    ],
    datasets: [
      { name: "diabetes_small.csv", type: "CSV", content: DIABETES_CSV },
      { name: "diabetes_small.arff", type: "ARFF", content: DIABETES_ARFF }
    ]
  },
  {
    id: 3,
    title: "Real-Time App Architecture",
    category: "Architecture",
    objective: "To design a high-level architecture for a Real-Time Data Warehousing system.",
    tools: "Diagramming Tool (Draw.io / Paper), Lucidchart",
    procedure: [
      "Identify sources: IoT Sensors, Transaction Logs, API Streams.",
      "Design Ingestion Layer: Kafka or RabbitMQ for buffering.",
      "Design Processing Layer: Spark Streaming or Flink for real-time ETL.",
      "Design Storage Layer: Dual approach - NoSQL (Cassandra/HBase) for speed + Data Warehouse (Snowflake/Redshift) for history.",
      "Design Serving Layer: Real-time dashboards (Grafana/Tableau)."
    ]
  },
  {
    id: 4,
    title: "SQL DDL for Star/Snowflake",
    category: "Modeling",
    objective: "To define SQL DDL schemas for a Sales Data Warehouse using Star and Snowflake schemas.",
    tools: "SQL Database (MySQL/PostgreSQL) or Virtual SQL Runner",
    procedure: [
      "Identify Fact table: Sales_Fact (keys: time_id, product_id, store_id; measures: units_sold, revenue).",
      "Identify Dimension tables: Time_Dim, Product_Dim, Store_Dim.",
      "Draft Star Schema DDL: Dimensions are denormalized.",
      "Draft Snowflake Schema DDL: Normalize Product_Dim into Product_Category_Dim.",
      "Execute CREATE TABLE statements."
    ]
  },
  {
    id: 5,
    title: "Real-Time DW Design",
    category: "Architecture",
    objective: "To design a schema specifically optimized for real-time analytics.",
    tools: "ER Diagram Tool",
    procedure: [
      "Focus on Hybrid Transaction/Analytical Processing (HTAP).",
      "Define In-Memory requirements.",
      "Create a schema that minimizes joins (flat tables).",
      "Plan for 'Micro-batch' updates.",
      "Simulate a continuous data stream insertion script."
    ],
    datasets: [
      { name: "transactions_stream.csv", type: "CSV", content: TRANSACTION_CSV }
    ]
  },
  {
    id: 6,
    title: "Dimensional Modeling Analysis",
    category: "Modeling",
    objective: "To analyze and distinguish between Star, Snowflake, and Galaxy schemas.",
    tools: "Comparative Analysis Matrix",
    procedure: [
      "Select a domain (e.g., Retail).",
      "Model as Star Schema: Measure query complexity (Low joins).",
      "Model as Snowflake Schema: Measure storage efficiency (Normalized).",
      "Model as Galaxy Schema: Multiple Fact tables sharing dimensions.",
      "List pros and cons for each regarding query performance vs. maintenance."
    ]
  },
  {
    id: 7,
    title: "OLAP Case Study",
    category: "OLAP/OLTP",
    objective: "To perform OLAP operations: Slice, Dice, Roll-up, and Drill-down.",
    tools: "OLAP Cube Simulator / Excel Pivot Tables",
    procedure: [
      "Load Sales Data.",
      "Slice: Select data for 'Year=2023' (One dimension fixed).",
      "Dice: Select 'Year=2023' AND 'Product=Electronics' (Sub-cube).",
      "Roll-up: Aggregate Monthly sales to Quarterly sales.",
      "Drill-down: Expand Region sales to Store-level sales."
    ]
  },
  {
    id: 8,
    title: "OLTP Case Study",
    category: "OLAP/OLTP",
    objective: "To understand OLTP characteristics: ACID properties and CRUD operations.",
    tools: "DBMS (MySQL)",
    procedure: [
      "Create a Transaction table.",
      "Simulate 'Atomicity': Start transaction, insert debit, insert credit, commit. Fail halfway to see rollback.",
      "Simulate 'Isolation': Concurrent reads/writes.",
      "Perform simple CRUD: Create User, Read Balance, Update Balance, Delete User."
    ]
  },
  {
    id: 9,
    title: "Warehouse Testing",
    category: "Testing",
    objective: "To implement testing strategies for Data Warehouse ETL pipelines.",
    tools: "SQL / Python PyTest",
    procedure: [
      "Count Validation: Source row count == Target row count.",
      "Data Completeness: Check for nulls in non-nullable columns.",
      "Data Transformation Accuracy: Verify specific logic (e.g., Price * Qty = Total).",
      "Duplicate Check: Ensure primary keys are unique in Fact table.",
      "Referential Integrity: Ensure FKs in Fact match PKs in Dimensions."
    ]
  }
];