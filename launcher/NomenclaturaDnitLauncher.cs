using System;
using System.Diagnostics;
using System.IO;
using System.Net;
using System.Threading;
using System.Windows.Forms;

namespace NomenclaturaDnit
{
    internal static class NomenclaturaDnitLauncher
    {
        private const string AppUrl = "http://127.0.0.1:4173";
        private const string BundledNode = @"C:\Users\admin\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe";

        [STAThread]
        private static void Main()
        {
            string appDirectory = AppDomain.CurrentDomain.BaseDirectory;
            string serverPath = Path.Combine(appDirectory, "server.js");

            if (!File.Exists(serverPath))
            {
                MessageBox.Show(
                    "Nao encontrei o arquivo server.js na mesma pasta do executavel.",
                    "Nomenclatura DNIT",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error);
                return;
            }

            string nodePath = ResolveNodePath();
            if (String.IsNullOrWhiteSpace(nodePath))
            {
                MessageBox.Show(
                    "Node.js nao encontrado. Instale o Node.js ou mantenha o ambiente do Codex disponivel.",
                    "Nomenclatura DNIT",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error);
                return;
            }

            if (!IsServerOnline())
            {
                StartServer(appDirectory, nodePath);
                Thread.Sleep(1600);
            }

            Process.Start(new ProcessStartInfo
            {
                FileName = AppUrl,
                UseShellExecute = true
            });
        }

        private static string ResolveNodePath()
        {
            if (File.Exists(BundledNode))
            {
                return BundledNode;
            }

            string path = Environment.GetEnvironmentVariable("PATH") ?? String.Empty;
            foreach (string directory in path.Split(Path.PathSeparator))
            {
                if (String.IsNullOrWhiteSpace(directory))
                {
                    continue;
                }

                string candidate = Path.Combine(directory.Trim(), "node.exe");
                if (File.Exists(candidate))
                {
                    return candidate;
                }
            }

            return null;
        }

        private static void StartServer(string appDirectory, string nodePath)
        {
            ProcessStartInfo startInfo = new ProcessStartInfo
            {
                FileName = nodePath,
                Arguments = "server.js",
                WorkingDirectory = appDirectory,
                CreateNoWindow = true,
                UseShellExecute = false,
                WindowStyle = ProcessWindowStyle.Hidden
            };

            Process.Start(startInfo);
        }

        private static bool IsServerOnline()
        {
            try
            {
                HttpWebRequest request = (HttpWebRequest)WebRequest.Create(AppUrl);
                request.Method = "GET";
                request.Timeout = 500;

                using (HttpWebResponse response = (HttpWebResponse)request.GetResponse())
                {
                    return response.StatusCode == HttpStatusCode.OK;
                }
            }
            catch
            {
                return false;
            }
        }
    }
}
