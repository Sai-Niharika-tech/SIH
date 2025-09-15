import pickle
from sklearn.tree import DecisionTreeClassifier

# Example training dataset (X = features, y = labels)
# Features could be counts of R, I, A, S, E, C answers
X = [
    [3, 1, 0, 0, 0, 0],  # More Realistic
    [0, 3, 1, 0, 0, 0],  # More Investigative
    [0, 0, 3, 1, 0, 0],  # More Artistic
    [0, 0, 0, 3, 1, 0],  # More Social
    [0, 0, 0, 1, 3, 0],  # More Enterprising
    [0, 0, 0, 0, 0, 3],  # More Conventionalpy 
]
y = [
    "Engineer", "Scientist", "Designer",
    "Teacher", "Manager", "Accountant"
]

# Train model
clf = DecisionTreeClassifier()
clf.fit(X, y)

# Save model
with open("career_model.pkl", "wb") as f:
    pickle.dump(clf, f)

print("Model trained and saved as career_model.pkl")
