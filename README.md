# 🧠 Unsupervised Learning Playground

### *Find Patterns Without Labels*

An interactive guide to **clustering** and **dimensionality reduction**, built to help you *see* how algorithms work — not just read about them.

> Imagine walking into a library with 10,000 unsorted books.
> No labels. No categories.
> Yet you instinctively group them.
>
> That’s **unsupervised learning**.

---

## 🚀 Overview

This project is a visual-first exploration of core unsupervised learning concepts:

* 📏 Distance Metrics
* ⚖️ Feature Scaling
* 🎯 K-Means Clustering
* 📉 Inertia & WCSS
* 🌌 DBSCAN
* 🌳 Hierarchical Clustering
* 🎲 Gaussian Mixture Models (GMM)
* 🧊 Curse of Dimensionality
* 📦 PCA (Principal Component Analysis)
* 🧭 t-SNE Visualization

---

## 🧩 What is Clustering?

Clustering groups similar data points together — without labels.

**Goal:**

* Points in the same cluster → **similar**
* Points in different clusters → **different**

---

## 🌍 Real-World Applications

* 🎧 Spotify → Music taste grouping
* 🍔 Zomato → User segmentation
* 🏥 Healthcare → Disease pattern discovery
* 💳 Fraud Detection → Anomaly detection

---

## 📏 Distance Metrics

Before clustering, we need to define *similarity*.

| Metric    | Intuition              | Use Case               |
| --------- | ---------------------- | ---------------------- |
| Euclidean | Straight-line distance | Images, spatial data   |
| Manhattan | Grid-based movement    | Outlier-resistant data |
| Cosine    | Direction (angle)      | Text, recommendations  |

> ⚠️ K-Means uses **Euclidean distance by default**

---

## ⚖️ Feature Scaling (CRITICAL)

Without scaling, large-value features dominate.

### Methods:

* **StandardScaler** → mean = 0, std = 1
* **MinMaxScaler** → values between [0, 1]

> 🚨 Most common mistake: running K-Means on unscaled data.

---

## 🎯 K-Means Clustering

**How it works:**

1. Pick K clusters
2. Assign points to nearest centroid
3. Update centroids
4. Repeat until stable

### Pros

* Fast
* Simple
* Scales well

### Cons

* Requires K
* Sensitive to outliers
* Fails on non-spherical clusters

---

## 📉 Inertia & WCSS

Measures cluster quality:

```
WCSS = Σ distance(point, centroid)²
```

* ✅ Low → tight clusters
* ❌ High → scattered clusters

---

## 📊 Choosing K — Elbow Method

Plot:

```
K vs WCSS
```

Pick the **“elbow point”** where improvement slows.

---

## 🌌 DBSCAN

Density-based clustering — no need for K.

### Key Parameters:

* `eps` → neighborhood radius
* `min_samples` → minimum points to form cluster

### Pros

* Finds arbitrary shapes
* Detects noise

### Cons

* Sensitive to parameters
* Struggles with varying densities

---

## 🌳 Hierarchical Clustering

Builds a tree (dendrogram) of clusters.

### Types:

* **Agglomerative** (bottom-up)
* **Divisive** (top-down)

### Linkage Methods:

* Ward (most common)
* Complete
* Average

---

## 🎲 Gaussian Mixture Models (GMM)

Unlike K-Means:

* K-Means → **hard assignment**
* GMM → **probabilistic assignment**

Example:

```
User = 70% budget shopper + 30% premium
```

---

## 🧊 Curse of Dimensionality

As dimensions increase:

* Distance becomes meaningless
* Data becomes sparse
* Clustering fails

> Rule of thumb:
> 👉 Reduce dimensions if features > 15

---

## 📦 PCA (Principal Component Analysis)

Reduces dimensions while preserving variance.

### Pipeline:

```
Scale → PCA → Clustering
```

### Key Ideas:

* Finds directions of maximum variance
* Compresses data
* Enables visualization

---

## 🧭 t-SNE

Used ONLY for visualization.

### Important Notes:

* ❌ Not for modeling
* ❌ Cannot transform new data
* ✅ Preserves local structure

---

## ⚖️ PCA vs t-SNE

| Feature  | PCA      | t-SNE         |
| -------- | -------- | ------------- |
| Speed    | Fast     | Slow          |
| Use case | Modeling | Visualization |
| New data | Yes      | No            |
| Linear   | Yes      | No            |

---

## 🧠 Algorithm Decision Guide

| Scenario                  | Algorithm    |
| ------------------------- | ------------ |
| Known K + simple clusters | K-Means      |
| Unknown K + noisy data    | DBSCAN       |
| Hierarchical structure    | Hierarchical |
| Overlapping clusters      | GMM          |
| Feature reduction         | PCA          |
| Visualization             | t-SNE        |

---

## 🧪 Example (scikit-learn)

```python
from sklearn.cluster import KMeans

kmeans = KMeans(n_clusters=3, random_state=42)
kmeans.fit(X)

labels = kmeans.labels_
centroids = kmeans.cluster_centers_
```

---

## ⚠️ Golden Rule

> **Always scale your data before clustering or PCA.**

---

## 🎯 Key Takeaways

* Distance defines everything
* Scaling is non-negotiable
* K-Means minimizes WCSS
* DBSCAN finds density, not shape
* High dimensions break intuition
* PCA makes clustering possible
* t-SNE is for visualization only

---

## 💡 Interactive Learning

This project is designed as a **hands-on learning hub**:

* Toggle scaling
* Adjust K
* Tune DBSCAN parameters
* Explore PCA projections
* Visualize t-SNE embeddings

---

## 🏁 Final Thought

Unsupervised learning is not about predicting answers —
it's about **discovering hidden structure**.

---

## ⭐ If you found this useful

Give the repo a ⭐ and share it with others learning ML!
