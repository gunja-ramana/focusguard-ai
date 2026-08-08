import pandas as pd

from sklearn.model_selection import train_test_split

from sklearn.ensemble import RandomForestClassifier

import joblib



data=pd.read_csv(
"dataset.csv"
)



X=data.drop(
"risk",
axis=1
)


y=data["risk"]



X_train,X_test,y_train,y_test = train_test_split(
X,
y,
test_size=0.2,
random_state=42
)



model=RandomForestClassifier(
n_estimators=100
)



model.fit(
X_train,
y_train
)



accuracy=model.score(
X_test,
y_test
)


print(
"Model Accuracy:",
accuracy
)



joblib.dump(
model,
"model.pkl"
)


print(
"Model Saved"
)