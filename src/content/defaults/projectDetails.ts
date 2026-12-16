// Built-in project write-ups (the original site content). Used to seed the database
// and as the fallback when the database cannot be reached.

const casesBubbleChart = "/images/projects/covid-19/cases-by-country-bubble.png";
const casesContinentChart = "/images/projects/covid-19/cases-by-continent.png";
const casesBarChart = "/images/projects/covid-19/cases-by-country-bar.png";
const testsChart = "/images/projects/covid-19/tests-by-country.png";
const timeSeriesChart = "/images/projects/covid-19/confirmed-over-time.png";
const netflixMoviesVsTvShows = "/images/projects/netflix/movies-vs-tvshows.png";
const netflixContentRatings = "/images/projects/netflix/content-ratings.png";
const netflixMovieDurations = "/images/projects/netflix/movie-durations.png";
const netflixContentOverYears = "/images/projects/netflix/content-over-years.png";
const netflixCorrelationHeatmap = "/images/projects/netflix/correlation-heatmap.png";
const fawClassDistribution = "/images/projects/fall-armyworm/class-distribution.png";
const fawSampleLeaves = "/images/projects/fall-armyworm/sample-leaves.png";
const fawModelArchitecture = "/images/projects/fall-armyworm/model-architecture.png";
const fawModel1Accuracy = "/images/projects/fall-armyworm/model1-accuracy.png";
const fawModel5Accuracy = "/images/projects/fall-armyworm/model5-accuracy.png";
const fawPredictionHealthy1 = "/images/projects/fall-armyworm/prediction-healthy-1.png";
const fawPredictionDiseased1 = "/images/projects/fall-armyworm/prediction-diseased-1.png";
const fawPredictionHealthy2 = "/images/projects/fall-armyworm/prediction-healthy-2.png";
const fawPredictionDiseased2 = "/images/projects/fall-armyworm/prediction-diseased-2.png";
const fawPredictionHealthy3 = "/images/projects/fall-armyworm/prediction-healthy-3.png";
const whHappinessOverTime = "/images/projects/world-happiness/happiness-over-time.png";
const whTop10Countries = "/images/projects/world-happiness/top-10-countries.png";
const whCorrelationHeatmap = "/images/projects/world-happiness/correlation-heatmap.png";
const whGdpVsHappiness = "/images/projects/world-happiness/gdp-vs-happiness.png";
const somaliaForecastDashboard = "/images/projects/powerbi/somalia-displacement-forecast.png";
const somaliaIdpsDashboard = "/images/projects/powerbi/somalia-idps-unhcr.png";

export interface ChartData {
  title: string;
  image: string;
  insight?: string;
}

export interface StackEntry {
  name: string;
  role: string;
}

export interface ProjectData {
  title: string;
  date: string;
  description: string;
  tags: string[];
  highlights?: string[];
  tools: string[];
  stack?: StackEntry[];
  role?: string;
  codeFile?: string;
  codeContent?: string;
  githubUrl?: string;
  keyInsight?: string;
  charts?: ChartData[];
  competitionUrl?: string;
  competitionName?: string;
}

export const projectDetails: Record<string, ProjectData> = {
  "somalia-displacement-forecast": {
    title: "Somalia Displacement Forecast Dashboard",
    date: "2025",
    description: "An interactive Power BI dashboard built on a Somalia displacement dataset covering 20+ districts and 8M+ displaced people. Records were cleaned in Power Query, modeled inside Power BI, and turned into KPIs and forecast-vs-actual measures with DAX — so the same view breaks displacement down by conflict, drought and flood, and lets a decision-maker see where the trend is heading, not just where it has been.",
    tags: ["power-bi", "dax", "power-query", "data-visualization", "humanitarian"],
    role: "Data analysis · BI dashboarding",
    charts: [
      { title: "Somalia Displacement Forecast Dashboard", image: somaliaForecastDashboard },
    ],
    tools: ["Power BI", "DAX", "Power Query", "Excel"],
    stack: [
      { name: "Power BI", role: "modeling & report design" },
      { name: "Power Query", role: "cleaning and shaping the raw feed" },
      { name: "DAX", role: "KPIs, forecast vs actual measures" },
      { name: "Excel", role: "source dataset staging" },
    ],
  },
  "somalia-idps-unhcr": {
    title: "Somalia IDPs Movement Dashboard (UNHCR-PRMN)",
    date: "2025",
    description: "A Power BI report built directly on the UNHCR-PRMN August 2023 dataset — the primary tracker for internal displacement in Somalia. Power Query reshaped the raw feed, DAX measures rolled it up into region, reason and priority-need views, and the resulting dashboard lets you follow where people moved, why they moved, and what they needed on arrival.",
    tags: ["power-bi", "dax", "power-query", "unhcr", "humanitarian"],
    role: "Data analysis · BI dashboarding",
    charts: [
      { title: "Somalia IDPs Dashboard", image: somaliaIdpsDashboard },
    ],
    tools: ["Power BI", "DAX", "Power Query"],
    stack: [
      { name: "Power BI", role: "interactive report & visuals" },
      { name: "Power Query", role: "shaping UNHCR-PRMN feed" },
      { name: "DAX", role: "region/reason/priority measures" },
    ],
  },
  "fall-armyworm-detection": {
    title: "Fall Armyworm Leaf Disease Detection Using Deep Learning",
    date: "2025",
    description: "A deep learning image classification project that detects Fall Armyworm damage on maize leaves — a pest responsible for major crop losses across East Africa. Five CNN architectures were trained end-to-end in TensorFlow/Keras, evaluated on held-out leaf images, and the strongest model reached 99.07% accuracy. Built for the PyCon Somalia 2025 Hackathon to make early, in-field disease detection practical for smallholder farmers.",
    tags: ["python", "tensorflow", "keras", "deep-learning", "cnn", "computer-vision"],
    competitionUrl: "https://zindi.africa/competitions/combating-food-insecurity-in-somalia",
    competitionName: "PyCon Somalia 2025 Hackathon",
    githubUrl: "https://github.com/Diini03/Data-Analysis-with-Python",
    charts: [
      { title: "Dataset Class Distribution", image: fawClassDistribution },
      { title: "Simple CNN Architecture", image: fawModelArchitecture },
      { title: "Model 5: Training Accuracy", image: fawModel5Accuracy },
      { title: "Prediction: Diseased Leaf", image: fawPredictionDiseased1 },
    ],
    tools: ["Python", "TensorFlow", "Keras", "NumPy", "Pandas", "Matplotlib", "Seaborn", "OpenCV", "Scikit-learn"],
    role: "Deep learning · Computer vision",
    stack: [
      { name: "Python", role: "end-to-end training pipeline" },
      { name: "TensorFlow / Keras", role: "building & training 5 CNN architectures" },
      { name: "OpenCV", role: "image preprocessing and augmentation" },
      { name: "Scikit-learn", role: "train/test split & evaluation metrics" },
      { name: "Matplotlib / Seaborn", role: "accuracy & loss visualization" },
    ],
    codeFile: "Fall_Armyworm_Detection.ipynb",
    codeContent: `# Fall Armyworm Leaf Disease Detection
# Deep Learning Image Classification Pipeline

import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Conv2D, MaxPooling2D, Flatten, Dense, Dropout
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras.callbacks import EarlyStopping, ModelCheckpoint
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import cv2
from sklearn.model_selection import train_test_split

# Load and prepare dataset
train_df = pd.read_csv("train.csv")
print(f"Dataset shape: {train_df.shape}")
print(f"Class distribution:\\n{train_df['label'].value_counts()}")

# Data augmentation for training
train_datagen = ImageDataGenerator(
    rescale=1./255,
    rotation_range=20,
    width_shift_range=0.2,
    height_shift_range=0.2,
    horizontal_flip=True,
    validation_split=0.2
)

# Model 1: Simple CNN (Baseline)
model1 = Sequential([
    Conv2D(32, (3, 3), activation='relu', input_shape=(224, 224, 3)),
    MaxPooling2D(2, 2),
    Conv2D(64, (3, 3), activation='relu'),
    MaxPooling2D(2, 2),
    Conv2D(128, (3, 3), activation='relu'),
    MaxPooling2D(2, 2),
    Flatten(),
    Dense(512, activation='relu'),
    Dropout(0.5),
    Dense(1, activation='sigmoid')
])

model1.compile(
    optimizer='adam',
    loss='binary_crossentropy',
    metrics=['accuracy']
)

# Train with callbacks
callbacks = [
    EarlyStopping(patience=5, restore_best_weights=True),
    ModelCheckpoint('best_model.h5', save_best_only=True)
]

history = model1.fit(
    train_generator,
    epochs=20,
    validation_data=val_generator,
    callbacks=callbacks
)

# Model 4: Advanced Transfer Learning (Best Model - 99.07% accuracy)
from tensorflow.keras.applications import MobileNetV2

base_model = MobileNetV2(weights='imagenet', include_top=False, input_shape=(224, 224, 3))
base_model.trainable = True  # Fine-tuning enabled

model4 = Sequential([
    base_model,
    tf.keras.layers.GlobalAveragePooling2D(),
    Dense(256, activation='relu'),
    Dropout(0.5),
    Dense(1, activation='sigmoid')
])

# Evaluation and prediction
def predict_leaf(image_path, model):
    img = cv2.imread(image_path)
    img = cv2.resize(img, (224, 224))
    img = img / 255.0
    img = np.expand_dims(img, axis=0)
    
    prediction = model.predict(img)[0][0]
    label = "Diseased (FAW)" if prediction > 0.5 else "Healthy"
    confidence = prediction if prediction > 0.5 else 1 - prediction
    
    return label, confidence

# Save final model for deployment
model4.save('fall_armyworm_detector.h5')
print("Model saved successfully for future use!")`,
  },
  "world-happiness-analysis": {
    title: "World Happiness Report Analysis (2008-2021)",
    date: "2025",
    description: "An exploratory analysis of the World Happiness Report from 2008 to 2021 — 2,363 country-year observations across 166+ countries. Pandas handled the cleaning and grouping, NumPy powered the numeric work, and Matplotlib/Seaborn turned the result into trend lines, top-10 rankings, and a correlation heatmap that shows which factors (GDP, social support, freedom, corruption) actually move happiness scores.",
    tags: ["python", "pandas", "matplotlib", "seaborn", "numpy", "eda"],
    githubUrl: "https://github.com/Diini03/Data-Analysis-with-Python",
    charts: [
      { title: "Average Global Happiness Over Time", image: whHappinessOverTime },
      { title: "Top 10 Happiest Countries", image: whTop10Countries },
      { title: "Correlation Between Happiness Factors", image: whCorrelationHeatmap },
    ],
    tools: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    role: "Exploratory data analysis",
    stack: [
      { name: "Python", role: "analysis and scripting" },
      { name: "Pandas", role: "cleaning and grouping 2,363 rows across 166+ countries" },
      { name: "NumPy", role: "numeric operations on the happiness factors" },
      { name: "Matplotlib / Seaborn", role: "trend lines, top-10 rankings, correlation heatmap" },
    ],
    codeFile: "World_Happiness_Report_2024.ipynb",
    codeContent: `# World Happiness Report Analysis
# Exploring factors that influence global happiness

import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

%matplotlib inline

# Set plot styles
sns.set(style="whitegrid", palette="pastel")

# Load dataset
df = pd.read_csv("world_happiness_report.csv")
print(f"Dataset shape: {df.shape}")
df.head()

# Key columns: Country name, year, Life Ladder (happiness score),
# Log GDP per capita, Social support, Healthy life expectancy,
# Freedom to make life choices, Generosity, Perceptions of corruption,
# Positive affect, Negative affect

# Dataset statistics
print(f"Dataset contains {len(df)} rows and {len(df.columns)} columns")
df.describe()

# Average happiness over time
yearly_avg = df.groupby('year')['Life Ladder'].mean()
plt.figure(figsize=(12, 6))
plt.plot(yearly_avg.index, yearly_avg.values, marker='o')
plt.title('Average Global Happiness Over Time')
plt.xlabel('Year')
plt.ylabel('Average Happiness Score (Life Ladder)')
plt.show()

# Top 10 happiest countries (latest year)
latest_year = df['year'].max()
top_10 = df[df['year'] == latest_year].nlargest(10, 'Life Ladder')
plt.figure(figsize=(10, 8))
plt.barh(top_10['Country name'], top_10['Life Ladder'], color=plt.cm.Pastel1.colors)
plt.xlabel('Happiness Score')
plt.title(f'Top 10 Happiest Countries in {latest_year}')
plt.gca().invert_yaxis()
plt.show()

# Correlation heatmap
numeric_cols = df.select_dtypes(include=[np.number]).columns
corr_matrix = df[numeric_cols].corr()
plt.figure(figsize=(12, 10))
sns.heatmap(corr_matrix, annot=True, cmap='RdBu_r', center=0, fmt='.2f')
plt.title('Correlation Between Happiness Factors')
plt.show()

# Does money buy happiness?
plt.figure(figsize=(10, 8))
plt.scatter(df['Log GDP per capita'], df['Life Ladder'], alpha=0.5)
plt.xlabel('Log GDP per Capita')
plt.ylabel('Happiness Score (Life Ladder)')
plt.title('Does Money Buy Happiness?')
plt.show()

print("Key Finding: Social support correlates 0.72 with happiness!")
print("Key Finding: Nordic countries consistently rank highest.")`,
  },
  "covid-19-analysis": {
    title: "Covid-19 Analysis and Visualization using Plotly Express",
    date: "2025",
    description: "A global COVID-19 analysis across 209 countries using the Worldometer and daily grouped datasets. Pandas cleaned and shaped the records; Plotly Express and Graph Objects turned them into interactive bar charts, bubble scatter plots, time-series lines, and a choropleth world map — so the story of how the pandemic spread, tested, and diverged by continent can be read from the visuals alone.",
    tags: ["python", "pandas", "plotly", "matplotlib", "data-visualization"],
    charts: [
      { title: "Total Cases by Country", image: casesBubbleChart },
      { title: "Cases Distribution by Continent", image: casesContinentChart },
      { title: "Confirmed Cases Over Time", image: timeSeriesChart },
    ],
    tools: ["Python", "Pandas", "Plotly Express", "Plotly Graph Objects", "Matplotlib"],
    role: "Interactive data visualization",
    stack: [
      { name: "Python", role: "loading and preparing the datasets" },
      { name: "Pandas", role: "shaping COVID data across 209 countries" },
      { name: "Plotly Express", role: "bar charts, scatter plots, bubble maps" },
      { name: "Plotly Graph Objects", role: "choropleth maps and custom layouts" },
    ],
    codeFile: "Covid-19_Analysis.ipynb",
    githubUrl: "https://github.com/Diini03/Data-Analysis-with-Python/blob/main/Covid-19%20Analysis%20and%20Visualization%20using%20Plotly%20Express.ipynb",
    codeContent: `# Data analysis and Manipulation
import plotly.graph_objs as go
import plotly.io as pio
import plotly.express as px
import pandas as pd

# Data Visualization
import matplotlib.pyplot as plt

# Importing Plotly
import plotly.offline as py
py.init_notebook_mode(connected=True)

# Initializing Plotly
pio.renderers.default = 'colab'

# Importing Dataset1
dataset1 = pd.read_csv("covid.csv")
dataset1.head()  # returns first 5 rows

# Information about Dataset1
# return concise summary of dataframe
dataset1.info()

# Importing Dataset2
dataset2 = pd.read_csv("covid_grouped.csv")
dataset2.head()  # return first 5 rows of dataset2

# Returns tuple of shape (Rows, columns)
print(dataset2.shape)

# Returns size of dataframe
print(dataset2.size)

# Information about Dataset2
dataset2.info()  # return concise summary of dataframe

# Columns labels of a Dataset1
dataset1.columns

# Drop NewCases, NewDeaths, NewRecovered rows from dataset1
dataset1.drop(['NewCases', 'NewDeaths', 'NewRecovered'], 
              axis=1, inplace=True)

# Select random set of values from dataset1
dataset1.sample(5)

# Creating Bar Chart for Total Cases by Country
fig = px.bar(dataset1.head(20), 
             x='Country/Region', 
             y='TotalCases',
             color='TotalCases',
             title='Total COVID-19 Cases by Country (Top 20)')
fig.show()

# Scatter plot: Total Cases vs Total Deaths
fig = px.scatter(dataset1, 
                 x='TotalCases', 
                 y='TotalDeaths',
                 color='Continent',
                 size='Population',
                 hover_name='Country/Region',
                 title='Total Cases vs Total Deaths')
fig.show()

# Choropleth Map - Global COVID-19 Cases
fig = px.choropleth(dataset1,
                    locations='iso_alpha',
                    color='TotalCases',
                    hover_name='Country/Region',
                    color_continuous_scale='Reds',
                    title='Global COVID-19 Total Cases')
fig.show()`,
  },
  "netflix-data-analysis": {
    title: "Netflix Data Analysis & Visualization",
    date: "2025",
    description: "An EDA on the Netflix catalog — 8,807 titles cleaned and profiled with Pandas. The analysis breaks the library down by content type (movies vs TV shows), rating, country of origin, and year added, and traces how Netflix's release strategy has shifted over time. Matplotlib and Seaborn visuals surface the patterns behind a catalog most people only ever scroll.",
    tags: ["python", "pandas", "seaborn", "matplotlib", "numpy", "eda"],
    charts: [
      { title: "Movies vs TV Shows", image: netflixMoviesVsTvShows },
      { title: "Top 10 Content Ratings", image: netflixContentRatings },
      { title: "Content Added Over the Years", image: netflixContentOverYears },
    ],
    tools: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    role: "Exploratory data analysis",
    stack: [
      { name: "Python", role: "notebook workflow" },
      { name: "Pandas", role: "cleaning 8,807 Netflix titles" },
      { name: "NumPy", role: "numeric summaries" },
      { name: "Matplotlib / Seaborn", role: "distribution, trend and rating charts" },
    ],
    codeFile: "Netflix_Data_Analysis.ipynb",
    githubUrl: "https://github.com/Diini03/Data-Analysis-with-Python/blob/main/Netflix%20Data%20Analysis%20%26%20Visualization.ipynb",
    codeContent: `# Cell 1: Import necessary libraries
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

# Configure visuals
sns.set(style='whitegrid')
plt.rcParams['figure.figsize'] = (10, 6)

# Load the Netflix dataset
df = pd.read_csv("netflix_titles.csv")
df.head()

# Dataset information
df.info()
print("\\nshape of dataset:", df.shape)

# Check missing values
missing_values = df.isnull().sum().sort_values(ascending=False)
missing_values[missing_values > 0]

# Dataset statistics
df.describe(include='all').T

# Data Cleaning
# Fill missing 'rating' with 'Unknown'
df['rating'].fillna('Unknown', inplace=True)

# Drop rows with missing 'country' or 'date_added'
df.dropna(subset=['country', 'date_added'], inplace=True)
print("After cleaning, dataset shape:", df.shape)

# Convert 'date_added' to datetime
df.columns = df.columns.str.strip()
df['date_added'] = df['date_added'].astype(str).str.strip()
df['date_added'] = pd.to_datetime(df['date_added'], errors='coerce', format='mixed')

# Extract year for trend analysis
df['year_added'] = df['date_added'].dt.year
df[['date_added', 'year_added']].head(10)

# Content Type Distribution (Movies vs TV Shows)
type_counts = df['type'].value_counts()
sns.barplot(x=type_counts.index, y=type_counts.values, palette='pastel')
plt.title('Distribution of Content Types on Netflix')
plt.xlabel('Type')
plt.ylabel('Count')
plt.show()

# Top 10 Countries by Content
country_counts = df['country'].value_counts().head(10)
plt.figure(figsize=(12, 6))
sns.barplot(x=country_counts.values, y=country_counts.index, palette='viridis')
plt.title('Top 10 Countries by Netflix Content')
plt.xlabel('Number of Titles')
plt.ylabel('Country')
plt.show()

# Content Added Over Years
yearly_counts = df['year_added'].value_counts().sort_index()
plt.figure(figsize=(12, 6))
plt.plot(yearly_counts.index, yearly_counts.values, marker='o', color='red')
plt.title('Netflix Content Added Over Years')
plt.xlabel('Year')
plt.ylabel('Number of Titles Added')
plt.grid(True)
plt.show()

# Rating Distribution
rating_counts = df['rating'].value_counts()
plt.figure(figsize=(12, 6))
sns.barplot(x=rating_counts.index, y=rating_counts.values, palette='coolwarm')
plt.title('Content Rating Distribution')
plt.xticks(rotation=45)
plt.xlabel('Rating')
plt.ylabel('Count')
plt.show()`,
  },
  "sql-business-analysis": {
    title: "SQL Business Data Analysis",
    date: "2025",
    description:
      "An end-to-end SQL project built in Microsoft SQL Server Management Studio (SSMS). A retail sales dataset of nearly 10,000 transactions was imported, explored and interrogated with T-SQL to answer real business questions — revenue and profit by category, regional performance, discount impact on margin, and which sub-categories are quietly losing money. The goal was to turn raw transactional data into decisions, not just charts.",
    tags: ["sql", "sql-server", "ssms", "business-analysis", "data-analysis"],
    role: "SQL analysis · Business reporting",
    keyInsight:
      "Discounts weren't uniformly profitable — a handful of sub-categories flipped to a loss once discount depth crossed a threshold, and most of the profit was carried by a small set of regions.",
    tools: ["SQL Server", "SSMS", "T-SQL"],
    stack: [
      { name: "SQL Server", role: "dataset storage & query engine" },
      { name: "SSMS", role: "writing, running and debugging queries" },
      { name: "T-SQL", role: "aggregations, filtering and business questions" },
      { name: "Aggregate functions", role: "SUM, AVG, COUNT, MIN, MAX for KPIs" },
      { name: "GROUP BY / HAVING", role: "category, region and segment breakdowns" },
    ],
    highlights: [
      "Imported and explored ~10,000 retail transactions in SQL Server",
      "Analyzed sales and profit across categories, regions and customer segments",
      "Identified loss-making sub-categories and the discount thresholds behind them",
      "Answered 6 core business questions with reusable, readable SQL queries",
      "Practiced core SQL concepts: SELECT, WHERE, GROUP BY, HAVING, CASE, aggregate functions",
    ],
    codeFile: "business_analysis.sql",
    codeContent: `-- SQL Business Data Analysis
-- Retail sales dataset (~10,000 transactions) in SQL Server

-- 1. Which product categories generated the highest sales?
SELECT
    Category,
    SUM(Sales)  AS TotalSales,
    SUM(Profit) AS TotalProfit
FROM Sales
GROUP BY Category
ORDER BY TotalSales DESC;

-- 2. Which regions were the most profitable?
SELECT TOP 5
    Region,
    SUM(Profit) AS TotalProfit
FROM Sales
GROUP BY Region
ORDER BY TotalProfit DESC;

-- 3. How did discounts affect profitability?
SELECT
    CASE
        WHEN Discount = 0             THEN 'No Discount'
        WHEN Discount BETWEEN 0.01 AND 0.2 THEN 'Low (1-20%)'
        WHEN Discount BETWEEN 0.21 AND 0.5 THEN 'Mid (21-50%)'
        ELSE 'High (>50%)'
    END AS DiscountBand,
    AVG(Profit) AS AvgProfit,
    COUNT(*)    AS Orders
FROM Sales
GROUP BY
    CASE
        WHEN Discount = 0             THEN 'No Discount'
        WHEN Discount BETWEEN 0.01 AND 0.2 THEN 'Low (1-20%)'
        WHEN Discount BETWEEN 0.21 AND 0.5 THEN 'Mid (21-50%)'
        ELSE 'High (>50%)'
    END
ORDER BY AvgProfit DESC;

-- 4. Which sub-categories generated losses?
SELECT
    SubCategory,
    SUM(Profit) AS TotalProfit
FROM Sales
GROUP BY SubCategory
HAVING SUM(Profit) < 0
ORDER BY TotalProfit ASC;

-- 5. Which customer segments contributed the most revenue?
SELECT
    Segment,
    SUM(Sales)  AS Revenue,
    SUM(Profit) AS Profit
FROM Sales
GROUP BY Segment
ORDER BY Revenue DESC;`,
  },
};
