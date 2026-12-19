# MkDocs makes a web page of every .md file in docs/. The files in docs/assets/documentation/ are downloads (the guide
# for A.I. assistants), so mkdocs.yml leaves them out (exclude_docs), and this hook copies them into the site as they are.
import os
import shutil


def on_post_build(config, **kwargs):
    src = os.path.join(config['docs_dir'], 'assets', 'documentation')
    dst = os.path.join(config['site_dir'], 'assets', 'documentation')
    if os.path.isdir(src):
        shutil.copytree(src, dst, dirs_exist_ok=True)
