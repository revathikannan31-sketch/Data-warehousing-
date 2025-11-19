# Data Warehousing & Analytics - Virtual Lab Manual

## Course Objectives
1. To understand the principles of Data Warehousing and ETL processes.
2. To master data exploration, cleaning, and integration using WEKA.
3. To design and implement Star, Snowflake, and Galaxy schemas.
4. To perform OLAP operations and understand OLTP concepts.
5. To analyze real-time data warehousing architectures.

---

## Experiment 1: Data Exploration and Integration

**Objective:** To perform data exploration and data integration on a dataset using WEKA tool.

**Tools Required:** WEKA 3.8+, Iris Dataset.

**Pre-lab Knowledge:** Basic understanding of Attributes, Instances, and CSV formats.

**Step-by-Step Procedure:**
1.  **Installation:** Ensure WEKA is installed (requires Java).
2.  **Loading Data:** Open WEKA Explorer -> Preprocess Tab -> Open file `iris_small.arff`.
3.  **Exploration:**
    *   Click on `sepallength`. Observe the histogram on the bottom right.
    *   Note the Statistics: Mean, StdDev, Max, Min.
    *   Repeat for the class attribute to see the class distribution (Setosa vs Versicolor vs Virginica).
4.  **Integration:**
    *   Assume a scenario where data comes from two sources (CSV and ARFF).
    *   Use WEKA's SimpleCLI or just manual editing to append rows from one file to another.
    *   Ensure attribute types match exactly before merging.

**Viva Questions:**
1.  **Q:** What is the difference between ARFF and CSV?
    *   **A:** ARFF includes metadata (@RELATION, @ATTRIBUTE types) which WEKA uses for validation. CSV is raw data.
2.  **Q:** What is the purpose of the 'Preprocess' tab?
    *   **A:** To load, clean, filter, and visualize raw data before applying algorithms.

---

## Experiment 2: Data Validation

**Objective:** To perform data validation and cleaning on a dataset.

**Tools Required:** WEKA, Diabetes Dataset (with missing values).

**Procedure:**
1.  Load `diabetes_small.arff`.
2.  **Identify Missing Values:** Look for columns with high counts of '0' where 0 is invalid (e.g., Blood Pressure = 0).
3.  **Apply Filter:**
    *   Click `Filter` -> `Choose`.
    *   Navigate to `unsupervised` -> `attribute` -> `ReplaceMissingValues`.
    *   Click `Apply`.
4.  **Verify:** Check the stats again. The '0's or '?' should be replaced by the mean/mode of the column.

**Viva Questions:**
1.  **Q:** Why is data cleaning important in DW?
    *   **A:** "Garbage In, Garbage Out". Analytical models fail or give wrong insights if data is dirty.

---

## Experiment 7: OLAP Case Study

**Objective:** To perform slice, dice, roll-up, and drill-down operations.

**Theory:**
*   **Slice:** Selection on one dimension (e.g., Year=2023).
*   **Dice:** Selection on two+ dimensions (e.g., Year=2023 AND Region=North).
*   **Roll-up:** Aggregation (City -> Country).
*   **Drill-down:** De-aggregation (Country -> City).

**Procedure:**
1.  Use the Virtual Lab Simulation tab.
2.  **Slice:** Select '2023' in the Year dropdown. Observe the table shrinks to show only 2023 data.
3.  **Dice:** Select '2023' AND Product 'Electronics'.
4.  **Roll-up:** Look at the 'Total' footer row. This represents the rolled-up sales for the current selection.

---

## Experiment 8: OLTP Case Study

**Objective:** To understand ACID properties.

**Theory:**
*   **Atomicity:** All or nothing.
*   **Consistency:** DB remains in valid state.
*   **Isolation:** Transactions don't interfere.
*   **Durability:** Saved data survives failure.

**Procedure:**
1.  Use the Virtual Lab Simulation tab.
2.  **Atomicity Check:** Try to Debit $1000 (more than balance). The system should reject the *entire* operation, not just update the log without updating the balance.
3.  **Durability Check:** Perform a credit. Reload the page (simulated persistence would keep it, but in this stateless React app, it resets—demonstrating the need for a persistent DB).

---

## Model Answers (Sample)

**Q:** Explain Star Schema.
**A:** A central Fact table connected to multiple denormalized Dimension tables. Fast for queries, easy to understand.

**Q:** Explain Snowflake Schema.
**A:** Dimensions are normalized (split into sub-tables). Saves space, harder to query (more joins).

---

## Assessment Rubric

| Criteria | Excellent (10) | Good (7) | Average (5) | Poor (0) |
|----------|----------------|----------|-------------|----------|
| **Execution** | Completed all steps, valid output. | Completed steps, minor errors. | Struggled with steps. | Did not complete. |
| **Viva** | Answered all questions correctly. | Answered most correctly. | Vague answers. | No answer. |
| **Report** | Clean formatting, screenshots included. | Readable, missing some details. | Messy, missing content. | No report. |
