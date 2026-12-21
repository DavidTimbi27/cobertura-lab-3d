import runpy
from pathlib import Path

runpy.run_path(str(Path(__file__).resolve().parent/'3.3_Pipeline/ejecutar.py'),run_name='__main__')
