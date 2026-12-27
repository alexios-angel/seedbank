import pytest

from seed_ling.cli import main


@pytest.mark.parametrize(("words", "said"), [([], "Hello, world!\n"), (["Ada"], "Hello, Ada!\n")])
def test_greets(words, said, monkeypatch, capsys):
    monkeypatch.setattr("sys.argv", ["seed-ling", *words])
    main()
    assert capsys.readouterr().out == said
