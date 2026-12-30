import numpy as np

def predict(train,target,test,penalty=.08):
    med=np.nanmedian(train,axis=0)
    med=np.nan_to_num(med,nan=0.)
    q=np.nanpercentile(train,[25,75],axis=0)
    scale=np.nan_to_num(q[1]-q[0],nan=0.)
    scale[scale<1e-8]=1.
    def features(x):
        z=np.clip((np.where(np.isfinite(x),x,med)-med)/scale,-5,5)
        return np.concatenate([z,z*np.abs(z)],axis=1)
    a=features(train)
    b=features(test)
    center=a.mean(0)
    a-=center
    b-=center
    mean=target.mean()
    coef=np.linalg.solve(a.T@a+penalty*len(a)*np.eye(a.shape[1]),a.T@(target-mean))
    return mean+b@coef

def run(directory):
    import pandas as pd
    from pathlib import Path
    def read(name):
        for ext in ['.parquet','.csv']:
            path=Path(directory)/(name+ext)
            if path.exists(): return pd.read_parquet(path) if ext=='.parquet' else pd.read_csv(path)
        raise FileNotFoundError(name)
    a,b,sample=map(read,['train','test','sample_submission'])
    assert 'move_cents' in a and len(sample)==len(b)
    idcols=[col for col in sample if col in b]
    if len(idcols)!=1:raise ValueError('Check sample ID column')
    idcol=idcols[0]
    if not b[idcol].is_unique or not sample[idcol].is_unique:raise ValueError('Duplicate test ID')
    features=[c for c in a.select_dtypes('number').columns if c in b and c not in idcols and c!='move_cents']
    if not features:raise ValueError('Expected common numeric columns')
    X=a[features].to_numpy(dtype=float)
    y=a.move_cents.to_numpy(dtype=float)
    if not np.isfinite(y).all():raise ValueError('Incomplete training labels')
    split=int(.8*len(y))
    holdout=predict(X[:split],y[:split],X[split:])
    print('File-order holdout RMSE',np.sqrt(np.mean((y[split:]-holdout)**2)))
    print('Training mean baseline',np.sqrt(np.mean((y[split:]-y[:split].mean())**2)))
    predictions=predict(X,y,b[features].to_numpy(dtype=float))
    col,=[k for k in sample if k!=idcol]
    sample[col]=sample[idcol].map(dict(zip(b[idcol],predictions)))
    assert np.isfinite(sample[col]).all()
    sample.to_csv('submission.csv',index=False,mode='x')

if __name__=='__main__':
    import sys
    run(sys.argv[1])
